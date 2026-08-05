'use client'
// import HeavyChart from '@/components/HeavyChart';
import dynamic from 'next/dynamic';
import React, { useState } from 'react';


const HeavyChart = dynamic(() => import('@/components/HeavyChart'))
const BarChart = dynamic(() => import('@/components/Chart').then((mod) => mod.BarChart))
const LineChart = dynamic(() => import('@/components/Chart').then((mod) => mod.LineChart));
const PieChart = dynamic(() => import('@/components/Chart').then(mod => mod.PieChart))

const DashBoardPage = () => {
    const [showChart, setShowChart] = useState(false);

    return (
        <div className='px-10 py-6 '>
            <h1 className='text-2xl font-semibold'>Dashboard</h1>
            <button onClick={() => setShowChart(true)}>Show Chart</button>
            {
                showChart && <HeavyChart />
            }

            <BarChart />
            <LineChart/>
            <PieChart/>
        </div>
    );
};

export default DashBoardPage;