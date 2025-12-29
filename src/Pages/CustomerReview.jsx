export const review = [
    { id: 1, img: "/Images/r1.jpg", alt: "review-1", review: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facilis, officiis molestiae! Illum delectus porro ipsam inventore iste, nostrum odit corporis, quaerat nisi, voluptate ad qui quae iusto ipsa. Optio, atque.", star: "⭐⭐⭐⭐⭐" },
    { id: 2, img: "/Images/r2.jpg", alt: "review-2", review: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facilis, officiis molestiae! Illum delectus porro ipsam inventore iste, nostrum odit corporis, quaerat nisi, voluptate ad qui quae iusto ipsa. Optio, atque", star: "⭐⭐⭐⭐" },
    { id: 3, img: "/Images/r3.jpg", alt: "review-3", review: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facilis, officiis molestiae! Illum delectus porro ipsam inventore iste, nostrum odit corporis, quaerat nisi, voluptate ad qui quae iusto ipsa. Optio, atque", star: "⭐⭐⭐" },
];

export const CustomerReview = () => {

    return (
        <>
            <div className="container my-5">

                {/* Title */}
                <h3 className="text-center fw-bold mb-4">Customer Reviews</h3>

                {/* Reviews Grid */}
                <div className="row g-4">
                    {review.map((curElem) => (
                        <div key={curElem.id} className="col-12 col-md-6 col-lg-4">
                            <div className="card shadow-sm p-3 review-card h-100">

                                {/* User Image */}
                                <div className="text-center">
                                    <img
                                        src={curElem.img}
                                        alt={curElem.alt}
                                        className="rounded-circle review-img mb-3"
                                    />
                                </div>

                                {/* Review Text */}
                                <p className="text-muted text-center">
                                    "{curElem.review}" <br/>
                                    {curElem.star}
                                </p>

                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}