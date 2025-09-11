import { useMemo } from "react";
import PageContainer from "../PageContainer";
import EmailListContent from "./EmailListContent";
import { useQuery } from "@tanstack/react-query";

const EmailsList = () => {


    const { data, isLoading, isError } = useQuery({
        queryKey: ["messages", "list"],
        queryFn: async () => {
            const res = await fetch("/api/v1/messages/list.json"); // don't prefix with /public
            if (!res.ok) throw new Error("Network error while fetching messages");
            return res.json();
        },
    });

    const emailList = useMemo(
        () => (data?.items ? data.items : []),
        [data]
    );
    
    return (
        <PageContainer title="Emails" description="Emails list page">
            <EmailListContent
                {...{
                    emailList
                }}
            />
        </PageContainer>
    );
};

export default EmailsList;
