import React, { useEffect, useState } from 'react';

import {
    AppItem,
    DrawerProps,
    Hamburger,
    NavCategory,
    NavCategoryItem,
    NavDivider,
    NavDrawer,
    NavDrawerBody,
    NavDrawerHeader,
    NavItem,
    NavSectionHeader,
    NavSubItem,
    NavSubItemGroup,
} from "@fluentui/react-components";

import {
    Label,
    Radio,
    RadioGroup,
    Switch,
    Tooltip,
    makeStyles,
    tokens,
    useId,
    useRestoreFocusSource,
    useRestoreFocusTarget,
} from "@fluentui/react-components";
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


const useStyles = makeStyles({
    root: {
        overflow: "hidden",
        display: "flex",
        height: "600px",
    },
    nav: {
        minWidth: "260px",
    },
    content: {
        flex: "1",
        padding: "16px",
        display: "grid",
        justifyContent: "flex-start",
        alignItems: "flex-start",
    },
    field: {
        display: "flex",
        marginTop: "4px",
        marginLeft: "8px",
        flexDirection: "column",
        gridRowGap: tokens.spacingVerticalS,
    },
    icon20: { fontSize: "20px" },
});

const Dashboard = bundleIcon(Board20Filled, Board20Regular);

import { useIsMobile } from '@/hooks';

import { Link, useNavigate } from 'react-router-dom';


type DrawerType = Required<DrawerProps>["type"];

export default function Sidebar({ isOpen, setIsOpen }) {
    const isSmallScreen = useIsMobile();
    const navigate = useNavigate();

    const styles = useStyles();

    const [enabledLinks, setEnabledLinks] = useState(true);
    const [type, setType] = useState<DrawerType>(isSmallScreen ? "overlay" : "inline");

    useEffect(() => {
        setType(isSmallScreen ? "overlay" : "inline");
    }, [isSmallScreen])

    const restoreFocusTargetAttributes = useRestoreFocusTarget();
    const restoreFocusSourceAttributes = useRestoreFocusSource();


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

            <NavDrawer
                defaultSelectedValue="2"
                defaultSelectedCategoryValue=""
                open={isOpen}
                type={type}
                //multiple={isMultiple}
                className={styles.nav}
                defaultOpenCategories={['0', '1']}
                onOpenChange={(_, { open }) => setIsOpen(open)} 
            >
                <NavDrawerBody>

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
                </NavDrawerBody>
            </NavDrawer>
        </>
    );
}
