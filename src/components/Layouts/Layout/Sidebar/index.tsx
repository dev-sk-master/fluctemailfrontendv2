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

import { Link, useLocation, useNavigate } from 'react-router-dom';
import InboxSidebarContent from './components/InboxSidebarContent';
import ContactsSidebarContent from './components/ContactsSidebarContent';


type DrawerType = Required<DrawerProps>["type"];

export default function Sidebar({ isOpen, setIsOpen }) {
    const location = useLocation();
    const isSmallScreen = useIsMobile();


    const isInbox = location.pathname.startsWith('/inbox');
    const isSettings = location.pathname.startsWith('/settings');
    const isContacts = location.pathname.startsWith('/people');

    const navigate = useNavigate();

    const styles = useStyles();

    const [enabledLinks, setEnabledLinks] = useState(true);
    const [type, setType] = useState<DrawerType>(isSmallScreen ? "overlay" : "inline");

    useEffect(() => {
        setType(isSmallScreen ? "overlay" : "inline");
    }, [isSmallScreen])

    const restoreFocusTargetAttributes = useRestoreFocusTarget();
    const restoreFocusSourceAttributes = useRestoreFocusSource();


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
                    {isInbox && <InboxSidebarContent />}

                    {isContacts && <ContactsSidebarContent />}

                </NavDrawerBody>
            </NavDrawer >
        </>
    );
}
