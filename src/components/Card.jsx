import React from 'react';

const Card = ({ issue }) => {
    return (
        <>
            <div className=' shadow-md cursor-pointer bg-slate-100 p-2 '>
                <div className="">
                    <img src={issue.userImg}
                        title={issue.requestedBy}
                        className=' h-[80px] w-[80px] rounded-full '
                        alt={issue.requestedBy} />
                    <h2>{issue.requestedBy}</h2>
                </div>
                <div className=" flex justify-between">
                    <h2 className='font-bold text[26px]'>{issue.subject}</h2 >

                    <div className=" ">
                        <span className={`font-semibold py-1 px-2
                                         shadow rounded mr-2 ${issue.priority == 'High' ? "text-red-500 bg-red-100"
                                : issue.priority == 'Medium'
                                    ? 'text-yellow-500 bg-yellow-100'
                                    : 'text-green-500 bg-green-100'
                            }`}>
                            {issue.priority}

                        </span>
                        <span className={`font-semibold py-1 px-2
                                         shadow rounded mr-2 ${issue.status == 'Pending' ? "text-red-500 bg-red-100" : issue.status == 'Submitted' ? 'text-yellow-500 bg-yellow-100' : 'text-green-500 bg-green-100'
                            }`}>{issue.status}</span>
                    </div>




                </div>
                <p className='my-2'>{issue.description}</p>
            </div>

        </>
    );
};

export default Card;