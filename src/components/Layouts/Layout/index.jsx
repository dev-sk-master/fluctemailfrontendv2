import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import { Stack } from '@mui/material';
import { CollapsedListWidthContextProvider } from '@/contexts/CollapsedListWidthContext';


import Header from './Header';
import Footer from './Footer';
import Sidebar from './Sidebar';

import { useIsMobile } from '@/hooks';

const Layout = () => {
    const [isOpen, setIsOpen] = useState(false);
    const isSmallScreen = useIsMobile();

    return (
        <Stack height="100dvh" width="100dvw">
            {/* Header */}
            <Header setIsOpen={setIsOpen} isOpen={isOpen} />

            {/* Main Content with Sidebar */}
            <Stack direction="row" flex={1} sx={{
                overflow: 'scroll', // prevent row overflow
            }}>
                <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

                <Stack flex={1} sx={{ p: 2 }}>
                    <CollapsedListWidthContextProvider>
                        <Outlet />
                    </CollapsedListWidthContextProvider>
                </Stack>
            </Stack>

            {/* Footer (optional) */}
            {isSmallScreen && <Footer />}
        </Stack>
    );
};

export default Layout;
