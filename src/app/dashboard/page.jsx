'use client'
// import HeavyChart from '@/components/HeavyChart';
import dynamic from 'next/dynamic';
import React, { useState } from 'react';


const HeavyChart = dynamic(()=> import('@/components/HeavyChart'))

const DashBoardPage = () => {
    const [showChart, setShowChart] = useState(false);

    return (
        <div className='px-10 py-6 '>
            <h1 className='text-2xl font-semibold'>Dashboard</h1>
            {
                showChart && <HeavyChart/>
            }
            <button onClick={()=>setShowChart(true)}>Show Chart</button>
        </div>
    );
};

export default DashBoardPage;