import CategoryRail from "../components/homeComponents/CategoryRail.jsx";
import PopulerUrunler from "../components/homeComponents/populerUrunler.jsx";
import TrustBar from "../components/homeComponents/trustBar.jsx";
import YeniUrunler from "../components/homeComponents/yeniUrunler.jsx";
import Indirimdekiler from "../components/homeComponents/Indirimdekiler.jsx";

export default function Home() {
    return (
        <div className="p-5">
            <CategoryRail/>
            <PopulerUrunler/>
            <TrustBar/>
            <YeniUrunler/>
            <Indirimdekiler/>

        </div>
    )
}