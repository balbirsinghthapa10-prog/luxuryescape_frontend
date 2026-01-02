import axios from "axios"

export const getAbout = async () => {
    try{
        const res=await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/about/get`)
        return res.data
    }catch(err){
        console.error(err)
    }
}

export const getMembers = async () => {
    try{
        const res=await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/member`)
        return res.data
    }catch(err){
        console.error(err)
    }
}