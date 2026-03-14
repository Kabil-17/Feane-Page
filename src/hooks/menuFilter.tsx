import type MenuItem from '@/types/food.tsx'


const menuFilter = (
    items:MenuItem[],
    search:string,
    category:string)
    :MenuItem[]=>{

    return items.filter((item)=>{

       const matchSearch = item.title.toLowerCase().includes(search.toLowerCase())
       
       const matchCategory = category === "all" ||
           item.category.toLowerCase() === category.toLowerCase()

        return matchSearch && matchCategory   // if the condition is true respected item is filtered
    })
}

export default menuFilter