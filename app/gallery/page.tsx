import Footer from "@/components/Footer";
import ImageGallery from "@/components/ImageGallery/ImageGallery";

export const metadata = {
    title: "L’empire Builders | Best Builders in Kerala",
    description: "We handle complete turnkey construction -from 2D planning and 3D designing to full execution and key handover. With 5+ years of experience and 50+ homes delivered across Kerala, we bring your dream home to life effortlessly.",
};

const page = () => {
    return (
        <>
            <div className='gallery_page padding_section' >
                <ImageGallery/>
            </div>
            <Footer title='Ready to work with us ?' />
        </>
    )
}

export default page;