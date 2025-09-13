import { HeaderLanding } from '@/components/landing/HeaderLanding'
import { Options } from '@/components/landing/Options'
import { PrincipalContent } from '@/components/landing/PrincipalContent'
import { QuickTour } from '@/components/landing/QuickTour'
import { TopBanner } from '@/components/landing/TopBanner'
import React from 'react'

//Principal: #03363e
//Secundario: #17494c
//Terciario: #e4f0d3

const LandingPage = () => {
  return (
    <div>
        <TopBanner/>
        <Options/>
        <HeaderLanding/>
        <PrincipalContent/>
        <QuickTour/>
    </div>
  )
}

export default LandingPage