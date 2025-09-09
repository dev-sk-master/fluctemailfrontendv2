import { Outlet } from 'react-router-dom';
import { Stack } from '@mui/material';

import Footer from './Footer';
import Header from './Header';

import { useIsMobile } from '@/hooks';

const LayoutWithOutSidebar = () => {
    const isSmallScreen = useIsMobile();

    return (
        <Stack height="100dvh">
            <Header setIsOpen={() => { }} isOpen={false} sidebarHidden={true} />

            <Stack flex={1} sx={{ p: 2 }}>
                <Outlet />
            </Stack>

            {isSmallScreen && <Footer />}
        </Stack>
    );
};

export default LayoutWithOutSidebar;
