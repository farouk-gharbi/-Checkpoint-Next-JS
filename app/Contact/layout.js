import Link from "next/link"

const layout =({children})=> {
    return (
        <div className="layout">
            <h1>Contact layout</h1>
            <ul>
                <Link href='/Contact'><li>Contact</li></Link>
                <Link href="/Contact/ContactDetails"><li>Contact Details</li></Link>
                
            </ul>
            {children}
        </div>
    )
}
export default layout