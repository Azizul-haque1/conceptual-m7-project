import React from 'react';
import Container from './Container';

const Count_Box = ({ data }) => {
    const pendingData = data.filter(p => p.status == 'Pending')
    const submittedData = data.filter(s => s.status === 'Submitted')
    const reviewedData = data.filter(r => r.status == 'Reviewed')


    return (
        <>
            <Container>
                <div className="grid grid-cols-3 gap-3 my-[50px]">
                    <div className="p-7 text-white rounded-md bg-gray-500 h-[150px] flex flex-col items-center justify-center gap-2">
                        <h2 className='text-3xl font-bold'>Pending</h2>
                        <p className='text-2xl'>{pendingData.length} </p>
                    </div>

                    <div className="p-7 text-white rounded-md bg-purple-500 h-[150px] flex flex-col items-center justify-center gap-2">
                        <h2 className='text-3xl font-bold'>Submitted</h2>
                        <p className='text-2xl'>{submittedData.length}</p>
                    </div>

                    <div className="p-7 text-white rounded-md bg-teal-500 h-[150px] flex flex-col items-center justify-center gap-2">
                        <h2 className='text-3xl font-bold'>Reviewed</h2>
                        <p className='text-2xl'>{reviewedData.length}</p>
                    </div>


                </div>
            </Container>

        </>
    );
};

export default Count_Box;