import { useEffect } from 'react';
import { GoArrowLeft } from 'react-icons/go';
import { Link, useLoaderData } from 'react-router';

const CoffeeDetails = () => {

    const coffee = useLoaderData()
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    console.log(coffee)
    return (
        <div>
            <section>
                <Link to={"/"} className='hover:bg-[#D2B48C] inline-block py-3 px-4 rounded-md my-14'>
                    <div className='flex items-center gap-2'>
                        <GoArrowLeft size={20} />
                        <h1 className='text-3xl font-[rancho] text-[#374151] text-shadow-[0_0px_4px_#374151]'>Back to home</h1>
                    </div>
                </Link>
                <div className='flex p-11 bg-[#F4F3F0] rounded-lg justify-evenly items-center'>
                    <img className='w-80' src={coffee.photoUrl} alt="nai" />
                    <div>
                        <h1 className='headline mb-5'>{coffee.name}</h1>
                        <h2 className='text-[#5C5B5B]'><span className='font-bold text-black'>Quantity:</span> {coffee.quantity}.</h2>
                        <h2 className='text-[#5C5B5B]'><span className='font-bold text-black'>Supplier:</span> {coffee.supplier}.</h2>
                        <h2 className='text-[#5C5B5B]'><span className='font-bold text-black'>Taste:</span> {coffee.taste}.</h2>
                        <h2 className='text-[#5C5B5B]'><span className='font-bold text-black'>Details:</span> {coffee.details}.</h2>
                        <h2 className='text-[#5C5B5B]'><span className='font-bold text-black'>Price:</span> {coffee.price}TK.</h2>

                    </div>
                </div>

            </section>
        </div>
    );
};

export default CoffeeDetails;