import Link from "next/link"


const Users = async ()=> {

   // const res =  await fetch('https://jsonplaceholder.typicode.com/Users',{
   //     cache : "force-cache"
   // })

    const res =  await fetch('https://jsonplaceholder.typicode.com/Users',{
        next : {
            revalidate : 30
        }
    })


    const users = await res.json()
    


    return (
        <div className="users">
            <h1>List Users</h1>

            {
                users.map((el,i,t)=> <Link href={`/Users/${el.id}`} key = {el.id} ><h3>{el.name}</h3></Link>)
            }
        </div>
    )
}
export default Users