import { FiArrowLeftCircle } from "react-icons/fi"
import { useNavigate } from "react-router-dom";

export const Bookmark = () => {

    const navigate = useNavigate();
    const handleGoBackButton = () => {
        navigate(-1);
    }

    return (
        <>
            <FiArrowLeftCircle onClick={handleGoBackButton} />
            <h3>Bookmark</h3>
        </>
    )
}
