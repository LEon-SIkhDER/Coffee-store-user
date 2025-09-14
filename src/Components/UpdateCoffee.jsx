import React, { useEffect } from 'react';
import { GoArrowLeft } from 'react-icons/go';
import { Link, useLoaderData, useNavigate } from 'react-router';
import Swal from 'sweetalert2';

const UpdateCoffee = () => {
    useEffect(() => {
        window.scrollTo(0, 0)
        setTimeout(() => {


            window.scrollTo({
                left: 0,
                top: 155,
                behavior: "smooth"  // 👈 adds transition
            })


        }, 150);

    }, [])
    const navigate = useNavigate()
    const coffee = useLoaderData()
    console.log(coffee)
    const handleUpdate = (e) => {
        e.preventDefault()
        const form = e.target
        const formData = new FormData(form)
        const updatedData = Object.fromEntries(formData);
        fetch(`http://localhost:3000/coffees/${coffee._id}`, {
            method: "PUT",
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updatedData)
        })
            .then(res => res.json())
            .then(data => {
                console.log("data after update:", data)
                if (data.modifiedCount) {
                    Swal.fire({
                        title: "Coffee Updated Successfully",
                        icon: "success",
                        draggable: false
                    }).then((result) => {
                        if (result.isConfirmed) {
                            navigate("/")

                        }
                    })


                }

            })

    }
    return (
        <div>
            <section>
                <Link to={"/"} className='hover:bg-[#D2B48C] inline-block py-3 px-4 rounded-md my-14'>
                    <div className='flex items-center gap-2'>
                        <GoArrowLeft size={20} />
                        <h1 className='text-3xl font-[rancho] text-[#374151] text-shadow-[0_0px_4px_#374151]'>Back to home</h1>
                    </div>

                </Link>



                <div className='px-40 py-20 bg-[#F4F3F0]'>
                    <div className='text-center max-w-4xl mx-auto'>
                        <h1
                            className='text-4xl font-[rancho] text-[#374151] text-shadow-[0_0px_4px_#374151]'>
                            Update Existing Coffee Details
                        </h1>
                        <p className='text-gray-500 my-8'>It is a long established fact that a reader will be distraceted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here.</p>
                    </div>

                    <form onSubmit={handleUpdate}>
                        <div className='grid grid-cols-2 gap-6'>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend text-base font-semibold">Name</legend>
                                <input type="text" className="h-12 w-full input focusInput border-none border-2" placeholder="Enter coffee name" name='name' defaultValue={coffee.name} />
                            </fieldset>

                            <fieldset className="fieldset">
                                <legend className="fieldset-legend text-base font-semibold">Quantity</legend>
                                <input type="text" className="h-12 w-full input focusInput border-none border-2" placeholder="Enter coffee quantity" name='quantity' defaultValue={coffee.quantity} />
                            </fieldset>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend text-base font-semibold">Supplier</legend>
                                <input type="text" className="h-12 w-full input focusInput border-none border-2" placeholder="Enter coffee supplier name" name='supplier' defaultValue={coffee.supplier} />
                            </fieldset>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend text-base font-semibold">Taste</legend>
                                <input type="text" className="h-12 w-full input focusInput border-none border-2" placeholder="Enter coffee taste" name='taste' defaultValue={coffee.taste} />
                            </fieldset>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend text-base font-semibold">Price</legend>
                                <input type="text" className="h-12 w-full input focusInput border-none border-2" placeholder="Enter coffee category" name='price' defaultValue={coffee.price} />
                            </fieldset>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend text-base font-semibold">Details</legend>
                                <input type="text" className="h-12 w-full input focusInput border-none border-2" placeholder="Enter coffee details" name='details' defaultValue={coffee.details} />
                            </fieldset>
                        </div>

                        <fieldset className="fieldset">
                            <legend className="fieldset-legend text-base font-semibold">Photo</legend>
                            <input type="text" className="h-12 w-full input focusInput border-none border-2" placeholder="Enter photo URL" name='photoUrl' defaultValue={coffee.photoUrl} />
                        </fieldset>
                        <button
                            className='btn w-full mt-6 bg-[#E3B577] border-2 border-[#331A15] font-[rancho] text-[#331A15] h-12 text-2xl font-extralight text-shadow-[0_0px_4px_#331A15] hover:bg-transparent'>
                            Update Coffee Details
                        </button>





                    </form>
                </div>





            </section>
        </div>
    );
};

export default UpdateCoffee;