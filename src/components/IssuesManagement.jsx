import React, { use, useState } from 'react';
import Container from './Container';
import Toggle_Btns from './Toggle_Btns';
import Count_Box from './Count_Box';
import Card from './Card';


const IssuesManagement = ({ fetchPromise }) => {
    const [toggleStatus, setToggleStatus] = useState("All")
    const initialData = use(fetchPromise)
    const [data, setData] = useState(initialData)
    console.log(data);


    return (
        <>

            <Count_Box data = {data} />

            <Toggle_Btns toggleStatus={toggleStatus} setToggleStatus={setToggleStatus} />

            <Container>
                <div className=' grid grid-cols-3 gap-4 my-4'>

                    {
                        initialData.map(issue => {
                            return (
                                <Card issue={issue} />

                            )
                        })
                    }

                </div>
            </Container>



        </>
    );
};

export default IssuesManagement;