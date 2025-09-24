import React from 'react';
import Container from './Container';

const Toggle_Btns = ({ toggleStatus, setToggleStatus }) => {
    const btns = ['All', 'Pending', 'Submitted', 'Reviewed']

    return (

        <Container>
            <div className="text-right mb-5">
                {
                    btns.map((btn, index) => <button
                        key={index}
                        onClick={() => setToggleStatus(btn)}
                        className={`toggle-btn ${toggleStatus === btn ? '!bg-purple-500 !text-white' : ''} ${index == 0 && 'rounded-l-md'} ${index == btns.length - 1 && 'rounded-r-md'}`}>{btn}</button>)

                }

            </div>
        </ Container>

    );
};

export default Toggle_Btns;