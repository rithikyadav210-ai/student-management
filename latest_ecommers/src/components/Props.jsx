function Products({name,prize}){
    return(
    <>
    
    <p>{name}</p>
    <p>{prize}</p>
    </>
    )
}
function Any(){
    return(
        <>
        <Products name="earphone" prize={20} />
        </>
    )
}
export default Any;