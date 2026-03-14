
function Footer() {
    return (
        <div className="flex flex-col items bg-[#222831] text-white py-10">
            <div className="max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-10 text-center mx-8 md:mx-25 lg:mx-50">
                <div className="space-y-4">
                    <div className="">
                        <h1 className="font-dancing text-3xl">Contact Us</h1>
                    </div>
                    <h2><i className="bi bi-geo-alt-fill"></i> Location</h2>
                    <h2><i className="bi bi-telephone-fill"></i> Call +01 1234567789</h2>
                    <h2><i className="bi bi-envelope"></i> demo@gmail.com</h2>
                </div>
                <div className="space-y-4">
                    <div className="">
                        <h1 className="font-dancing text-3xl">Fean</h1>
                    </div>
                    <p>Necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with</p>
                </div>
                <div className="space-y-4">
                    <div className="">
                        <h1 className="font-dancing text-3xl">Opening Hours</h1>
                    </div>
                    <p>Everyday</p>
                    <p>10.00 AM-10.00 PM</p>
                </div>
            </div>
            <div className="flex justify-center gap-2">
                <i className="bi bi-facebook ic"></i>
                <i className="bi bi-twitter ic"></i>
                <i className="bi bi-linkedin ic"></i>
                <i className="bi bi-instagram ic"></i>
                <i className="bi bi-threads ic"></i>
            </div>

            <div className="flex flex-col items-center pt-8 pb-8 gap-8">
                <p>© 2026 All Rights Reserved By Free Html Templates</p>
                <p>© Distributed By ThemeWagon</p>
            </div>
        </div>
    )
}

export default Footer