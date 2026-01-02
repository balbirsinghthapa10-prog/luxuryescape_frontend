'use client';
import { antic } from '@/utility/font';
import { Button, Link } from '@nextui-org/react';
import React from 'react';
import MainSlider from './MainSlider';
import DestinationandOverview from './DestinationandOverview';
import TripHighlights from './TrekHighlights';
import DetailedItenary from './DetailedItenary';
import FAQPackage from './FAQPackage';
import QuoteModal from './QuoteModal';
import { useQuery } from '@tanstack/react-query';
import { getTourBySlug } from '@/services/tours';
import Loader from '@/shared/Loader';
import { saveBookingDetails } from '@/utility/BookingStorageHandler';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { ChevronLeft, Download } from 'lucide-react';
import Customize from '@/shared/Customize';
import jsPDF from 'jspdf';

interface Props {
  id: string;
}

const SinglePackage: React.FC<Props> = ({ id }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isDownloading, setIsDownloading] = React.useState(false);
  const router = useRouter();

  const { data: singleTour, isLoading } = useQuery({
    queryKey: ['singleTour', id],
    queryFn: () => getTourBySlug(id),
  });

  const activitiesWithImages =
    singleTour?.data?.specificTour?.tourHighlights?.map(
      (activity: any, index: number) => ({
        activity: activity,
      })
    );

  const itineraryWithImages =
    singleTour?.data?.specificTour?.tourItinerary?.map(
      (item: any, index: number) => ({
        days: `Day ${item.day}`,
        title: item.title,
        description: item.description,
        photo: item.photo || '',
        hotels: item.accommodation,
        links: item.links,
        fineDining:item.fineDining
      })
    );

  const trip = {
    title: singleTour?.data?.specificTour?.tourName,
    totalDays: singleTour?.data?.specificTour?.duration,
    ideal_date: singleTour?.data?.specificTour?.idealTime?.join(', '),
    price: singleTour?.data?.specificTour?.cost,
    description: singleTour?.data?.specificTour?.tourOverview,
    activities: activitiesWithImages,
    inclusions: singleTour?.data?.specificTour?.tourInclusion,
    exclusions: singleTour?.data?.specificTour?.tourExclusion,
    itinerary: itineraryWithImages,
    faqs: singleTour?.data?.specificTour?.faq,
  };

  const downloadItinerary = async () => {
    setIsDownloading(true);
    
    try {
      const doc = new jsPDF();
      let yPosition = 20;
      const pageWidth = doc.internal.pageSize.width;
      const margin = 20;
      const maxWidth = pageWidth - 2 * margin;

      // Helper function to add text with automatic line breaks
      const addWrappedText = (text: string, x: number, y: number, maxWidth: number, fontSize: number = 12) => {
        doc.setFontSize(fontSize);
        const lines = doc.splitTextToSize(text, maxWidth);
        doc.text(lines, x, y);
        return y + (lines.length * fontSize * 0.4);
      };

      // Helper function to check if we need a new page
      const checkPageBreak = (currentY: number, additionalHeight: number = 20) => {
        if (currentY + additionalHeight > doc.internal.pageSize.height - 20) {
          doc.addPage();
          return 20;
        }
        return currentY;
      };

      // Add logo before title
      try {
        const logoPath = '/luxlogo.png'; // Adjust this path to your actual logo
        const img = new window.Image();
        img.crossOrigin = 'anonymous';
        
        await new Promise<void>((resolve) => {
          img.onload = () => {
            try {
              // Create a canvas to convert the image to base64
              const canvas = document.createElement('canvas');
              const ctx = canvas.getContext('2d');
              canvas.width = img.width;
              canvas.height = img.height;
              ctx?.drawImage(img, 0, 0);
              
              const imgData = canvas.toDataURL('image/png');
              
              // Calculate logo dimensions (max width 40, maintain aspect ratio)
              const logoMaxWidth = 40;
              const aspectRatio = img.height / img.width;
              const logoWidth = logoMaxWidth;
              const logoHeight = logoMaxWidth * aspectRatio;
              
              // Center the logo horizontally
              const logoX = (pageWidth - logoWidth) / 2;
              
              // Add logo to PDF
              doc.addImage(imgData, 'PNG', logoX, yPosition, logoWidth, logoHeight);
              yPosition += logoHeight + 15; // Add spacing after logo
            } catch (error) {
              console.warn('Could not add logo to PDF:', error);
            }
            resolve();
          };
          
          img.onerror = () => {
            console.warn('Could not load logo image');
            resolve();
          };
          
          img.src = logoPath;
        });
      } catch (error) {
        console.warn('Logo loading failed:', error);
      }

      // Title
      doc.setFontSize(24);
      doc.setFont('helvetica', 'bold');
      yPosition = addWrappedText(trip.title || 'Trip Itinerary', margin, yPosition, maxWidth, 24);
      yPosition += 15;

      // Trip Details
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      yPosition = addWrappedText('Trip Details', margin, yPosition, maxWidth, 16);
      yPosition += 10;

      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      
      if (trip.totalDays) {
        yPosition = addWrappedText(`Duration: ${trip.totalDays} days / ${Number(trip.totalDays) - 1} nights`, margin, yPosition, maxWidth);
        yPosition += 5;
      }

      if (trip.ideal_date) {
        yPosition = addWrappedText(`Best Seasons: ${trip.ideal_date}`, margin, yPosition, maxWidth);
        yPosition += 5;
      }

      if (trip.price && trip.price > 0) {
        yPosition = addWrappedText(`Starting Price: $${trip.price} per person`, margin, yPosition, maxWidth);
        yPosition += 15;
      }

      // Description
      if (trip.description) {
        yPosition = checkPageBreak(yPosition, 30);
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        yPosition = addWrappedText('Overview', margin, yPosition, maxWidth, 16);
        yPosition += 10;

        doc.setFontSize(12);
        doc.setFont('helvetica', 'normal');
        yPosition = addWrappedText(trip.description, margin, yPosition, maxWidth);
        yPosition += 15;
      }

      // Highlights
      if (trip.activities && trip.activities.length > 0) {
        yPosition = checkPageBreak(yPosition, 30);
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        yPosition = addWrappedText('Trip Highlights', margin, yPosition, maxWidth, 16);
        yPosition += 10;

        doc.setFontSize(12);
        doc.setFont('helvetica', 'normal');
        trip.activities.forEach((activity: any, index: number) => {
          yPosition = checkPageBreak(yPosition, 15);
          yPosition = addWrappedText(`• ${activity.activity}`, margin, yPosition, maxWidth);
          yPosition += 5;
        });
        yPosition += 10;
      }

      // Inclusions
      if (trip.inclusions && trip.inclusions.length > 0) {
        yPosition = checkPageBreak(yPosition, 30);
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        yPosition = addWrappedText('Inclusions', margin, yPosition, maxWidth, 16);
        yPosition += 10;

        doc.setFontSize(12);
        doc.setFont('helvetica', 'normal');
        trip.inclusions.forEach((inclusion: string) => {
          yPosition = checkPageBreak(yPosition, 15);
          yPosition = addWrappedText(`• ${inclusion}`, margin, yPosition, maxWidth);
          yPosition += 5;
        });
        yPosition += 10;
      }

      // Exclusions
      if (trip.exclusions && trip.exclusions.length > 0) {
        yPosition = checkPageBreak(yPosition, 30);
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        yPosition = addWrappedText('Exclusions', margin, yPosition, maxWidth, 16);
        yPosition += 10;

        doc.setFontSize(12);
        doc.setFont('helvetica', 'normal');
        trip.exclusions.forEach((exclusion: string) => {
          yPosition = checkPageBreak(yPosition, 15);
          yPosition = addWrappedText(`• ${exclusion}`, margin, yPosition, maxWidth);
          yPosition += 5;
        });
        yPosition += 10;
      }

      // Detailed Itinerary
      if (trip.itinerary && trip.itinerary.length > 0) {
        yPosition = checkPageBreak(yPosition, 30);
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        yPosition = addWrappedText('Detailed Itinerary', margin, yPosition, maxWidth, 16);
        yPosition += 10;

        trip.itinerary.forEach((day: any, index: number) => {
          yPosition = checkPageBreak(yPosition, 40);
          
          // Day title
          doc.setFontSize(14);
          doc.setFont('helvetica', 'bold');
          yPosition = addWrappedText(`${day.days}: ${day.title}`, margin, yPosition, maxWidth, 14);
          yPosition += 8;

          // Day description
          doc.setFontSize(12);
          doc.setFont('helvetica', 'normal');
          yPosition = addWrappedText(day.description, margin, yPosition, maxWidth);
          yPosition += 5;


        });
      }

      // Generate filename
      const filename = `${trip.title?.replace(/[^a-z0-9]/gi, '_').toLowerCase() || 'itinerary'}_itinerary.pdf`;
      
      // Save the PDF
      doc.save(filename);
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleBookNow = () => {
    // Create booking details object including all pricing details
    const bookingDetails = {
      adventureId: singleTour?.data?.specificTour?._id,
      adventureName: trip.title,
      adventureSlug: singleTour?.data?.specificTour?.slug,
      adventureType: 'Tour' as const,
      price: trip.price,
      quantity: 1,
      // Include pricing details from API response
      singleSupplementaryPremiumFiveStar:
        singleTour?.data?.bookingDetails?.singleSupplementaryPremiumFiveStar ||
        0,
      singleSupplementaryFourStar:
        singleTour?.data?.bookingDetails?.singleSupplementaryFourStar || 0,
      singleSupplementaryFiveStar:
        singleTour?.data?.bookingDetails?.singleSupplementaryFiveStar || 0,
      solo: singleTour?.data?.bookingDetails?.solo || 0,
      soloPremiumFiveStar:
        singleTour?.data?.bookingDetails?.soloPremiumFiveStar || 0,
      soloFourStar: singleTour?.data?.bookingDetails?.soloFourStar || 0,
      soloFiveStar: singleTour?.data?.bookingDetails?.soloFiveStar || 0,
      standardPremiumFiveStar:
        singleTour?.data?.bookingDetails?.standardPremiumFiveStar || 0,
      standardFourStar: singleTour?.data?.bookingDetails?.standardFourStar || 0,
      standardFiveStar: singleTour?.data?.bookingDetails?.standardFiveStar || 0,
    };

    saveBookingDetails(bookingDetails);

    router.push('/checkout');
  };

  if (isLoading) return <Loader />;

  return (
    <div className="lg:px-20 px-4 lg:my-16 my-4">
      {/* Header Section */}
      <div className="flex flex-col gap-6">
        <Button
          onClick={() => router.back()}
          isIconOnly
          size="md"
          className="bg-primary text-white mb-0"
        >
          <ChevronLeft size={20} />
        </Button>
        <h1
          className={`text-primary lg:text-5xl text-2xl tracking-wide ${antic.className}`}
        >
          {trip.title}
        </h1>
        <section className="flex lg:flex-row flex-col items-center justify-between">
          <div className="flex gap-20 items-center flex-wrap max-sm:gap-8 sm:w-4/5 w-full">
            <main className="">
              <h1
                className={` font-semibold tracking-wide lg:text-base text-sm`}
              >
                Trip Duration
              </h1>
              <p>
                {trip.totalDays} days / {Number(trip?.totalDays) - 1} nights
              </p>
            </main>
            <main className="">
              <h1
                className={` font-semibold tracking-wide lg:text-base text-sm`}
              >
                Best Seasons
              </h1>
              <p>{trip.ideal_date}</p>
            </main>
            {trip?.price > 0 && (
              <main className="">
                <h1
                  className={` font-semibold tracking-wide lg:text-base text-sm`}
                >
                  Starting from
                </h1>
                <p>
                  ${trip.price} <span className="text-gray-500">/ person</span>
                </p>
              </main>
            )}
          </div>
          <div className="flex flex-col gap-2 lg:mt-0 mt-8 sm:w-1/5 w-full">
            <Button
              onPress={downloadItinerary}
              isLoading={isDownloading}
              variant="bordered"
              className="border border-gray-400 rounded-sm px-8 py-0 text-gray-700 max-sm:w-full"
              startContent={!isDownloading && <Download size={16} />}
            >
              {isDownloading ? 'Generating PDF...' : 'Download Itinerary'}
            </Button>
            <Button
              onPress={() => setIsOpen(true)}
              variant="bordered"
              className="border border-primary rounded-sm px-8 py-0 text-primary max-sm:w-full"
            >
              Get Customized Quote
            </Button>
            <Button
              onPress={handleBookNow}
              className="bg-primary rounded-sm px-8 py-0 text-white max-sm:w-full"
            >
              Book with us
            </Button>
          </div>
        </section>
      </div>
      <QuoteModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        Title={trip.title}
        type={singleTour?.data?.specificTour?.type}
        tourId={singleTour?.data?.specificTour?._id}
      />
      <MainSlider
        gallery={singleTour?.data?.specificTour?.gallery}
        thumbnail={singleTour?.data?.specificTour?.thumbnail}
      />
      <DestinationandOverview description={trip.description} />
      <TripHighlights
        activities={trip.activities}
        inclusions={trip.inclusions}
        exclusions={trip.exclusions}
      />
      <DetailedItenary itinerary={trip.itinerary} />
      {singleTour?.data?.specificTrek?.routeMap && (
        <div className="w-full flex flex-col gap-8 items-center justify-start">
          <h1
            className={`text-primary lg:text-3xl text-xl tracking-wide ${antic.className}`}
          >
            Route Map
          </h1>
          <div className="w-full h-[700px]">
            <Image
              src={singleTour?.data?.specificTrek?.routeMap}
              alt="image"
              height={1000}
              width={1000}
              className="object-contain w-full h-full rounded-2xl"
            />
          </div>
        </div>
      )}
      {trip.faqs && trip.faqs.length > 0 && <FAQPackage faqs={trip.faqs} />}

      <Customize />
    </div>
  );
};

export default SinglePackage;