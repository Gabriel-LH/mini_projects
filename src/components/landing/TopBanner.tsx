import Link from 'next/link'
import React from 'react'

export const TopBanner = () => {
  return (
    <div className='bg-[#03363e] text-center p-3'>
        <ul className='flex gap-3 justify-center text-white'>
            <li>
                CX Trends 2024
            </li>
            <li>
                Unlock growth with costumer service
            </li>
            <li>
                <Link href="#" className='underline'>
                    Get the report
                </Link>
            </li>
        </ul>
    </div>
  )
}