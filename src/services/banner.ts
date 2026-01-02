
import axios from "axios"

export const getBanner = async (pageName:string) => {
    try{
        const res=await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/banner/get-banner/${pageName}`)
        return res.data
    }catch(err){
        console.error(err)
    }
}

export const getDestintionDetail=async(destination:string)=>{
    try{
        const res=await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/destination/get-desc/${destination}`)
        return res.data
    }
    catch(err){
        console.error(err)
    }
}

export const getRatings=async()=>{
    try{
        const res=await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/rating`)
        return res.data
    }catch(err){
        console.error(err)
    }
}