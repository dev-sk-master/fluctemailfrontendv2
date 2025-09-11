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




const InboxSidebarContent = ({

}) => {
    const styles = useStyles();

    const navigate = useNavigate();

    const personalInboxes = [
        { name: 'Inbox', route: '/inbox', icon: <MailInboxRegular className={styles.icon20} /> },
        { name: 'Sent', route: '/inbox/sent', icon: <SendRegular className={styles.icon20} /> },
        { name: 'Drafts', route: '/inbox/drafts', icon: <DocumentRegular className={styles.icon20} /> },
        { name: 'Junk email', route: '/inbox/junk', icon: <MailWarningRegular className={styles.icon20} /> },
        { name: 'Deleted', route: '/inbox/deleted', icon: <DeleteRegular className={styles.icon20} /> },
    ];

    const sharedInboxes = [
        { name: 'all', route: '/inbox/shared-all', icon: <CircleRegular className={styles.icon20} /> },
        { name: 'dev', route: '/inbox/dev', icon: <CircleRegular className={styles.icon20} /> },
        { name: 'sales', route: '/inbox/sales', icon: <CircleRegular className={styles.icon20} /> },
        { name: 'support', route: '/inbox/support', icon: <CircleRegular className={styles.icon20} /> },
        { name: 'test 1', route: '/inbox/test1', icon: <CircleRegular className={styles.icon20} /> },
        { name: 'Deleted', route: '/inbox/deleted', icon: <DeleteRegular className={styles.icon20} /> },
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
                    Personal Inbox
                </NavCategoryItem>

                <NavSubItemGroup >
                    {personalInboxes.map((item, index) => (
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
                    Shared Inbox
                </NavCategoryItem>
                <NavSubItemGroup>
                    {sharedInboxes.map((item, index) => (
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

export default InboxSidebarContent;
