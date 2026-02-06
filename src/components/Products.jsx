import useHttps from "../hooks/useHttps"

const Products = () => {

    const { data, error, loader } = useHttps('https://api.escuelajs.co/api/v1/products');

    if (loader)
        return (
            <div className="h-screen bg-gray-100 flex justify-center items-center">
                <h1 className="text-3xl animate-pulse">Loading...</h1>
            </div>
        )

    if (error)
        return (
            <div className="p-8">
                    <h1 className="text-rose-500 text-center">{error}🔴</h1>
            </div>
        )

    return (
        <div className='min-h-screen  bg-gray-100 '>
            <div className='w-7/12 mx-auto shadow p-8 bg-white'>
                <h1 className='text-2xl font-bold text-center mb-5'>
                    Products
                </h1>

                <div className=" grid grid-cols-4 gap-5">
                    {
                        data.map((items, index) => (
                            <div key={index}>
                                <img src={items.images} alt="" />
                                <p>{items.title}</p>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default Products