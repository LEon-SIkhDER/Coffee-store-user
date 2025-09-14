import React, { useEffect, useState } from 'react';
import { GiCoffeeCup } from 'react-icons/gi';
import { IoMdEye } from 'react-icons/io';
import { MdDelete, MdEdit } from 'react-icons/md';
import { PiCoffee } from 'react-icons/pi';
import { Link, useLocation } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import Swal from 'sweetalert2';

const Coffees = () => {
    const [coffees, setCoffees] = useState([])
    const [deletingId, setDeletingId] = useState(null)
    const location = useLocation()
    console.log(location)
    useEffect(() => {
        fetch("http://localhost:3000/coffees")
            .then(res => res.json())
            .then(data => setCoffees(data))

    }, [])











    const handleDelete = (id) => {


        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`http://localhost:3000/coffees/${id}`, {
                    method: "DELETE"
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            toast.success('Deleted')



                            setDeletingId(id)
                            setTimeout(() => {
                                const filteredCoffees = coffees.filter((coffee) => coffee._id !== id)
                                setCoffees(filteredCoffees)
                            }, 500);




                        }

                    })

            }
        });

    }


    return (
        <div className='mt-28'>
            <ToastContainer />

            <section>
                <div className='text-center mb-12'>
                    <p className='text-center text-xl text-[#1B1A1A]'>--- Sip & Savor ---</p>
                    <h2 className='headline text-center  font-semibold '>Our Popular Coffees</h2>
                    <Link to={"/add"} className='btn bg-[#E3B577] border-2 border-[#331A15] font-[rancho] text-white text-2xl font-extralight text-shadow-[0_0px_4px_#331A15] hover:bg-transparent'>Add Coffee <span><PiCoffee size={20} color='black' /></span></Link>
                </div>
                <div className='grid grid-cols-2 gap-8'>
                    {
                        coffees.map((coffee) =>
                            <div
                                className={`bg-[#F5F4F1]  flex items-center justify-between rounded-lg duration-500 ${deletingId === coffee._id ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}
                                key={coffee._id} >
                                <img className='p-5 max-w-52' src={coffee.photoUrl} alt="image of coffee" />
                                <div className='space-y-2'>
                                    <h1 className='text-xl text-[#5C5B5B]'><span className='text-xl font-semibold text-black'>Name:</span> {coffee.name}</h1>
                                    <h1 className='text-xl text-[#5C5B5B]'><span className='text-xl font-semibold text-black'>Quantity:</span> {coffee.quantity}</h1>
                                    <h1 className='text-xl text-[#5C5B5B]'><span className='text-xl font-semibold text-black'>Price:</span> {coffee.price} TK</h1>
                                </div>
                                <div className='space-y-2 px-12'>
                                    <Link
                                        to={`/details/${coffee._id}`}
                                        className='block bg-[#D2B48C] p-2.5 rounded-sm'>
                                        <IoMdEye size={20} color='#ffffff' />
                                    </Link>
                                    <Link
                                        to={`/update/${coffee._id}`}
                                        className='block bg-[#3C393B] p-2.5 rounded-sm'>
                                        <MdEdit size={20} color='#ffffff' />
                                    </Link>
                                    <button onClick={() => handleDelete(coffee._id)} className='block bg-[#EA4744] p-2.5 rounded-sm'><MdDelete size={20} color='#ffffff' /></button>
                                </div>
                            </div>
                        )
                    }
                </div>











            </section>
        </div>
    );
};

export default Coffees;