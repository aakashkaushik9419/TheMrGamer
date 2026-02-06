import { Helmet } from 'react-helmet-async';
import HeroSection from '../components/store/HeroSection';
import PrimeBanner from '../components/store/PrimeBanner';
import ProductPage from '../components/store/ProductPage';

function Store(){
    return(
        <>
        <Helmet>
                <title>Store | The Mr. Gamer</title>
                <meta
                  name="description"
                  content="Join The Mr. Gamer's ultimate gaming community! Connect with like-minded gamers, share your reviews, and shape the future of gaming."
                />
                <meta
                  name="keywords"
                  content="gaming community, gaming store, gaming accessories, gaming consoles, gamingpcs, gaming laptops join gamers, gaming forums, game reviews, connect with gamers, gaming enthusiasts"
                />
                <meta property="og:type" content="website" />
                <meta property="og:title" content="Gaming Community | The Mr. Gamer" />
                <meta
                  property="og:description"
                  content="Become part of an epic gaming community. Meet other gamers, exchange reviews, and stay at the forefront of gaming trends!"
                />
                <meta
                  property="og:image"
                  content="https://themrgamer.com/assets/tmgl-B_KmKoA0.webp"
                />
                <meta
                  property="og:url"
                  content="https://themrgamer.com/CommunityPage"
                />
                <meta property="og:site_name" content="The Mr. Gamer" />
              </Helmet>
        <HeroSection/>
        <ProductPage/>
       {/* <CategoryButtons/>
        <PopularProducts/>
        
        <OffersComponent/>*/}
        <PrimeBanner/>
        </>
    )
}
export default Store;