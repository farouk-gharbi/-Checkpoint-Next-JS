const Profil = async ({params})=> {

    const {id} = await params

    const res = await fetch (`https://jsonplaceholder.typicode.com/users/${id}`)
    const user = await res.json()

    return (
        <div className="id">
            <h1>Profil</h1>
            <h2>{user.name}</h2>
            <h3>{user.username}</h3>
        </div>
    )
}
export default Profil