import { useCallback, useEffect, useRef, useState } from 'react';
import { Virtuoso } from 'react-virtuoso';


import { useCollapsedListWidthContext } from '@/contexts/CollapsedListWidthContext';
import { Box, useTheme } from '@mui/material';

import { useIsMobile } from '@/hooks';



type WithOptionalId = { id?: string };

const CustomVirtuosoList = (
  props
) => {
  const isSmallScreen = useIsMobile();
  const { shadows } = useTheme();
  const { isCollapsed, data, itemContent, activeEmailId, ...rest } = props;

  const scrollRef = useRef(null);
  const isResizing = useRef(false);
  const initialX = useRef(0);
  const initialWidth = useRef(320);

  const {
    collapsedListWidth: collapsedWidth,
    setCollapsedListWidth: setCollapsedWidth,
  } = useCollapsedListWidthContext();
  const [currentIndex, setCurrentIndex] = useState(0);

  console.log(props)


  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'row',
        width: isSmallScreen ? '100%' : `${collapsedWidth}px`,
        position: 'relative',
      }}
    >
      <Virtuoso
        ref={scrollRef}
        {...rest}
      
        data={data}
        itemContent={(index, item) => {
          return itemContent(index, {
            ...item,
            setCurrentIndex: () => {
              setCurrentIndex(index);
            },
          });
        }}
       
      />
      {isCollapsed && !isSmallScreen && (
        <Box
        
          style={{
            width: '3px',
            height: '100%',
            background: '#ccc',
            cursor: 'col-resize',
            position: 'absolute',
            right: 0,
            top: 0,
            zIndex: 10,
          }}
        />
      )}
    </Box>
  );
};

export default CustomVirtuosoList;
