import { CiCircleChevRight, CiDeliveryTruck } from "react-icons/ci";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { GiCash } from "react-icons/gi";
import { RiCustomerService2Fill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { OtherInfo } from "../Pages/OtherInfo";


export const Home = () => {

    const navigate = useNavigate();
    const handleMenPage = () => {
        navigate("/men")
    }

    const handleWomenPage = () => {
        navigate("/woman")
    }

    const handleTechPage = () => {
        navigate("/tech-products")
    }

    const techProduct = [
        {
            id: 1,
            img: "./Images/Gaming-CPU.png",
            title: "Gaming CPU",
            price: "50,000",
        },
        {
            id: 2,
            img: "./Images/gaming-laptop.jpg",
            title: "Gaming Laptop",
            price: "1,00,000",
        },
        {
            id: 3,
            img: "./Images/gaming-mouse.png",
            title: "Gaming Mouse",
            price: "40,000",
        },
        {
            id: 4,
            img: "./Images/speaker.png",
            title: "speaker",
            price: "5500",
        }
    ]

    const womanProduct = [
        {
            id: 1,
            img: "./Images/p8.png",
            title: "Multicolor hoodie",
            price: "3500",
        },
        {
            id: 2,
            img: "./Images/womenMiddie.png",
            title: "woman middie",
            price: "5500",

        },
        {
            id: 3,
            img: "./Images/womenSaree_1.png",
            title: "woman red sari",
            price: "7000",
        },
        {
            id: 4,
            img: "./Images/womenCoat.png",
            title: "woman winter coat",
            price: "8500",
        }
    ]

    const manProduct = [
        {
            id: 1,
            img: "./Images/blackJeans.png",
            title: "Black jeans",
            price: "6500",
        },
        {
            id: 2,
            img: "./Images/sunglasses.png",
            title: "sunglasses",
            price: "8550",

        },
        {
            id: 3,
            img: "./Images/shop2.png",
            title: "winter hoodie",
            price: "7000",
        },
        {
            id: 4,
            img: "./Images/touserMen.png",
            title: "trouser",
            price: "7500",
        }
    ]

    const lookingProduct = [
        {
            id: 1,
            img: "./Images/new1.png",
            title: "product-image",
        },
        {
            id: 2,
            img: "./Images/new2.png",
            title: "product-image",
        },
        {
            id: 3,
            img: "./Images/new3.png",
            title: "product-image",
        },
        {
            id: 4,
            img: "./Images/gamingCpu.png",
            title: "product-image",
        },
        {
            id: 5,
            img: "./Images/washingMachine.png",
            title: "product-image",
        },
        {
            id: 6,
            img: "./Images/kid-shoes.png",
            title: "product-image",
        },
        {
            id: 7,
            img: "./Images/tv.png",
            title: "product-image",
        },
        {
            id: 8,
            img: "./Images/menWatch.png",
            title: "product-image",
        },
    ]


    return (
        <>

            <div className="container my-4">
                <div className="row align-items-center">


                    <div className="col-md-6">
                        <img
                            src="./Images/home.png"
                            alt="home-photo"
                            className="img-fluid"
                        />
                    </div>

                    <div className="col-md-6 text-start ps-5">
                        <h3 className="text-primary fw-bold">New Collection</h3>
                        <p>
                            Discover the Latest Trends - Grab Yours Before It's Gone!<br />
                            Upgrade Your Look - The New Collection is Here!
                        </p>
                        <button type="button" className="btn btn-warning px-4">
                            Shop Now
                        </button>
                    </div>

                </div>
            </div>

            <h3 className="section-title">Woman wear</h3>

            <fieldset className="container my-4 bg-dark">

                <div className="arrow-box d-flex justify-content-end">
                    <CiCircleChevRight onClick={handleWomenPage} style={{ fontSize: "2rem", cursor: "pointer" }} />
                </div>

                <div className="row mt-3">
                    {womanProduct.map((item) => (
                        <div className="col-6 col-md-3 mb-4" key={item.id}>
                            <div className="product-card">
                                <img src={item.img} alt={item.title} className="product-img" />
                                <p className="product-title">{item.title}</p>
                                <p className="price">₹ {item.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
            
            </fieldset>


            <br />

            <h3 className="section-title">Man wear</h3>

            <fieldset className="container my-4 bg-dark">

                <div className="arrow-box d-flex justify-content-end">
                    <CiCircleChevRight onClick={handleMenPage} style={{ fontSize: "2rem", cursor: "pointer" }} />
                </div>

                <div className="row mt-3">
                    {manProduct.map((item) => (
                        <div className="col-6 col-md-3 mb-4" key={item.id}>
                            <div className="product-card">
                                <img src={item.img} alt={item.title} className="product-img" />
                                <p className="product-title">{item.title}</p>
                                <p className="price">₹ {item.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </fieldset>

            <br />

            <h3 className="section-title">Tech Products</h3>

            <fieldset className="container my-4 bg-dark">

                <div className="arrow-box d-flex justify-content-end">
                    <CiCircleChevRight onClick={handleTechPage} style={{ fontSize: "2rem", cursor: "pointer" }} />
                </div>

                <div className="row mt-3">
                    {techProduct.map((item) => (
                        <div className="col-6 col-md-3 mb-4" key={item.id}>
                            <div className="product-card">
                                <img src={item.img} alt={item.title} className="product-img" />
                                <p className="product-title">{item.title}</p>
                                <p className="price">₹ {item.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </fieldset>


                <h3 className="section-title">You Might Look These</h3>

                <fieldset className="container my-4 bg-dark py-4 rounded">

                    <div className="row">
                        {lookingProduct.map((item) => (
                            <div className="col-6 col-md-3 mb-4" key={item.id}>
                                <div className="looking-card">
                                    <img src={item.img} alt={item.title} className="looking-img" />
                                    <p className="looking-title">{item.title}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                </fieldset>



            <OtherInfo/>

        </>
    )
}