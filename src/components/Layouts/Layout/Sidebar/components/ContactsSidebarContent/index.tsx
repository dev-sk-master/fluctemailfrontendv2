import { makeStyles, NavCategory, NavCategoryItem, NavDivider, NavDrawer, NavDrawerBody, NavSubItem, NavSubItemGroup } from "@fluentui/react-components";
import {
    MailInboxRegular,
    SendRegular,
    DocumentRegular,
    MailWarningRegular,
    DeleteRegular,
    bundleIcon,
    Board20Filled,
    Board20Regular,
    CircleRegular,

} from "@fluentui/react-icons";
import { useNavigate } from "react-router-dom";


const useStyles = makeStyles({
    icon20: { fontSize: "20px" },
});




const ContactsSidebarContent = ({

}) => {
    const styles = useStyles();

    const navigate = useNavigate();

    const privateContacts = [
        { name: 'Contacts', route: 'people/private/contacts', icon: <MailInboxRegular className={styles.icon20} /> },
        { name: 'List', route: '/people/private/lists', icon: <SendRegular className={styles.icon20} /> }
    ];

    const publicContacts = [
        { name: 'Contacts', route: 'people/public/contacts', icon: <MailInboxRegular className={styles.icon20} /> },
        { name: 'List', route: '/people/public/lists', icon: <SendRegular className={styles.icon20} /> }
    ];

    return (
        <>


            {/* <NavDrawerHeader>
                        <Tooltip content="Close Navigation" relationship="label">
                            <Hamburger onClick={() => setIsOpen(!isOpen)} />
                        </Tooltip>
                    </NavDrawerHeader> */}
            <NavCategory value="0">
                <NavCategoryItem >
                    Private
                </NavCategoryItem>

                <NavSubItemGroup >
                    {privateContacts.map((item, index) => (
                        <NavSubItem
                            key={index}
                            //href={item.route} 
                            onClick={() => navigate(item.route)}
                            value={index.toString()}
                        >
                            {item.icon}  {item.name}
                        </NavSubItem>
                    ))}
                </NavSubItemGroup>
            </NavCategory>

            <NavDivider />

            <NavCategory value="1" >
                <NavCategoryItem>
                    Public
                </NavCategoryItem>
                <NavSubItemGroup>
                    {publicContacts.map((item, index) => (
                        <NavSubItem
                            key={index}
                            //  href={item.route} 
                            onClick={() => navigate(item.route)}
                            value={index.toString()}>
                            {item.icon} {item.name}
                        </NavSubItem>
                    ))}
                </NavSubItemGroup>
            </NavCategory>

        </>
    );
};

export default ContactsSidebarContent;
