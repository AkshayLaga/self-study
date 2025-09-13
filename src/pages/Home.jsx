import React, { Fragment } from 'react'
import Hero from '../components/Hero'
import FeaturedDestination from '../components/FeaturedDestination'
import ExclusiveOffers from '../components/ExclusiveOffers'

const Home = () => {
  return (
    <Fragment>
        <Hero/>
        <FeaturedDestination/>
        <ExclusiveOffers/>
    </Fragment>
  )
}

export default Home