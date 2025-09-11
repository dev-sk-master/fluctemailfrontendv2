import { Stack } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import { useIsMobile } from '@/hooks';
import ContactsListComponent from "./ContactsListComponent";

import { useCollapsedListWidthContext } from '@/contexts/CollapsedListWidthContext';

const ContactList = () => {
  const navigate = useNavigate();
  const { collapsedListWidth } = useCollapsedListWidthContext();
  const { visibility, type, contactId } = useParams();

  const isMobile = useIsMobile();
  const isContactLists = false;


  const { data } = useQuery({
    queryKey: ["contacts", "list"],
    queryFn: async () => {
      const res = await fetch("/api/v1/contact-list/list.json"); // don't prefix with /public
      if (!res.ok) throw new Error("Network error while fetching messages");
      return res.json();
    },
  });

  const contacts = data?.items ?? [];

  return (
    <>
      <Stack
        direction="row"
        sx={{ height: "100vh", width: "100%", overflow: "hidden" }}
      >


        {(!isMobile || (isMobile && !contactId)) &&
          (isContactLists ? (
            <>List</>
          ) : (
            <ContactsListComponent
              {...{
                contacts
              }}
            />
          ))}

        <Stack
          sx={{
            flex: 1,
            height: "100%",
            overflow: "auto",
          }}
        >
          <Outlet />
        </Stack>

      </Stack>




    </>
  );
};

export default ContactList;
