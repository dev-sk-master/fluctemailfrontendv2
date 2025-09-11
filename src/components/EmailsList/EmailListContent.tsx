import { useParams } from "react-router-dom";
import EmailListRenderer from "./EmailListRenderer";


const EmailListContent = ({ emailList }) => {
    const { emailId: isOpenedMail, inboxName } = useParams();



    return (
        <>
            <EmailListRenderer
                {...{
                    emailList
                }}
            />
        </>
    );
};

export default EmailListContent;
