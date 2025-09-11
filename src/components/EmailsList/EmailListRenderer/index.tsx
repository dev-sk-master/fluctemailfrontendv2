import { Badge, Checkbox, JSXElement, Table, TableRow, Tooltip } from "@fluentui/react-components";
import * as React from "react";
import {
  FolderRegular,
  EditRegular,
  OpenRegular,
  DocumentRegular,
  PeopleRegular,
  DocumentPdfRegular,
  VideoRegular,
  MoreVerticalRegular,
  StarFilled,
  StarRegular,
} from "@fluentui/react-icons";
import {
  PresenceBadgeStatus,
  Avatar,
  DataGridBody,
  DataGridRow,
  DataGrid,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridCell,
  TableCellLayout,
  TableColumnDefinition,
  createTableColumn,
} from "@fluentui/react-components";
import { Box, Stack, TableCell, Typography } from "@mui/material";
import { Outlet, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { TableVirtuoso } from 'react-virtuoso';
import moment from 'moment';
import EmailItemCollapsed from '../EmailItemCollapsed';
import EmailListItemMobile from "../EmailListItemMobile";
//import EmailListItemMobile from '../EmailListItemMobile';
import { useIsMobile } from '@/hooks';

// type FileCell = {
//   label: string;
//   icon: JSXElement;
// };

// type LastUpdatedCell = {
//   label: string;
//   timestamp: number;
// };

// type LastUpdateCell = {
//   label: string;
//   icon: JSXElement;
// };

// type AuthorCell = {
//   label: string;
//   status: PresenceBadgeStatus;
// };

// type Item = {
//   id: string;
//   from: string,
//   to: string,
//   subject: string,
//   assignedTo: string,
//   status: string,
//   date: string
// };

// const items: Item[] = [
//   {
//     id: "1",
//     from: "john@nautixsolutions.com",
//     to: "maria@nautixsolutions.com",
//     subject: "Project kickoff",
//     assignedTo: "alex@nautixsolutions.com",
//     status: "new",
//     date: "7h ago"
//   },
//   {
//     id: "2",
//     from: "lisa@nautixsolutions.com",
//     to: "john@nautixsolutions.com",
//     subject: "Bug report",
//     assignedTo: "maria@nautixsolutions.com",
//     status: "todo",
//     date: "Yesterday at 1:45 PM"
//   },
//   {
//     id: "3",
//     from: "peter@nautixsolutions.com",
//     to: "lisa@nautixsolutions.com",
//     subject: "Design draft",
//     assignedTo: "james@nautixsolutions.com",
//     status: "completed",
//     date: "Tue at 9:30 AM"
//   },
//   {
//     id: "4",
//     from: "alex@nautixsolutions.com",
//     to: "sibu@nautixsolutions.com",
//     subject: "Weekly update",
//     assignedTo: "peter@nautixsolutions.com",
//     status: "todo",
//     date: "2025-08-25T17:45:00Z"
//   },
//   {
//     id: "5",
//     from: "maria@nautixsolutions.com",
//     to: "alex@nautixsolutions.com",
//     subject: "Client feedback",
//     assignedTo: "lisa@nautixsolutions.com",
//     status: "new",
//     date: "2025-08-27T08:20:00Z"
//   },
//   {
//     id: "6",
//     from: "james@nautixsolutions.com",
//     to: "peter@nautixsolutions.com",
//     subject: "Resource allocation",
//     assignedTo: "john@nautixsolutions.com",
//     status: "completed",
//     date: "2025-08-21T10:00:00Z"
//   },
//   {
//     id: "7",
//     from: "john@nautixsolutions.com",
//     to: "james@nautixsolutions.com",
//     subject: "Budget review",
//     assignedTo: "sibu@nautixsolutions.com",
//     status: "todo",
//     date: "2025-08-23T13:05:00Z"
//   },
//   {
//     id: "8",
//     from: "sibu@nautixsolutions.com",
//     to: "lisa@nautixsolutions.com",
//     subject: "Invoice clarification",
//     assignedTo: "john@nautixsolutions.com",
//     status: "completed",
//     date: "2025-08-22T09:45:00Z"
//   },
//   {
//     id: "9",
//     from: "lisa@nautixsolutions.com",
//     to: "alex@nautixsolutions.com",
//     subject: "QA status",
//     assignedTo: "maria@nautixsolutions.com",
//     status: "new",
//     date: "2025-08-28T07:30:00Z"
//   },
//   {
//     id: "10",
//     from: "peter@nautixsolutions.com",
//     to: "john@nautixsolutions.com",
//     subject: "Team availability",
//     assignedTo: "lisa@nautixsolutions.com",
//     status: "todo",
//     date: "2025-08-26T15:10:00Z"
//   }
// ];


// const columns: TableColumnDefinition<Item>[] = [
//   createTableColumn<Item>({
//     columnId: "from",
//     compare: (a, b) => {
//       return a.from.localeCompare(b.from);
//     },
//     renderHeaderCell: () => {
//       return "From";
//     },
//     renderCell: (item) => {
//       return (
//         <TableCellLayout>
//           {item.from}
//         </TableCellLayout>
//       );
//     },
//   }),
//   createTableColumn<Item>({
//     columnId: "to",
//     compare: (a, b) => {
//       return a.from.localeCompare(b.to);
//     },
//     renderHeaderCell: () => {
//       return "To";
//     },
//     renderCell: (item) => {
//       return (
//         <TableCellLayout>
//           {item.to}
//         </TableCellLayout>
//       );
//     },
//   }),
//   createTableColumn<Item>({
//     columnId: "subject",
//     compare: (a, b) => {
//       return a.subject.localeCompare(b.subject);
//     },
//     renderHeaderCell: () => {
//       return "Subject";
//     },
//     renderCell: (item) => {
//       return (
//         <TableCellLayout>
//           {item.subject}
//         </TableCellLayout>
//       );
//     },
//   }),
//   createTableColumn<Item>({
//     columnId: "assignedTo",
//     compare: (a, b) => {
//       return a.assignedTo.localeCompare(b.assignedTo);
//     },
//     renderHeaderCell: () => {
//       return "Assigned To";
//     },
//     renderCell: (item) => {
//       return (
//         <TableCellLayout
//         >
//           <Tooltip content={item.assignedTo} relationship="label" >
//             <Avatar
//               color="colorful"
//               aria-label={item.assignedTo}
//               name={item.assignedTo}

//             />
//           </Tooltip>
//         </TableCellLayout>
//       );
//     },
//   }), createTableColumn<Item>({
//     columnId: "status",
//     compare: (a, b) => {
//       return a.status.localeCompare(b.status);
//     },
//     renderHeaderCell: () => {
//       return "Status";
//     },
//     renderCell: (item) => {
//       return (
//         <TableCellLayout>
//           <Badge appearance="outline"
//             color={
//               item.status === 'new' ? 'important' :
//                 item.status === 'todo' ? 'warning' :
//                   item.status === 'completed' ? 'success' :
//                     'brand'
//             }>
//             {item.status}
//           </Badge>

//         </TableCellLayout>
//       );
//     },
//   }),
//   createTableColumn<Item>({
//     columnId: "date",
//     compare: (a, b) => {
//       return a.date.localeCompare(b.date);
//     },
//     renderHeaderCell: () => {
//       return "Date";
//     },
//     renderCell: (item) => {
//       return (
//         <TableCellLayout>
//           {item.date}
//         </TableCellLayout>
//       );
//     },
//   })
// ];

const EmailListRenderer = ({
  emailList
}) => {
  const navigate = useNavigate();
  const { emailId, inboxName } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const isComposeMode = !!searchParams.get('compose');
  const isCollapsed = !!emailId || isComposeMode;

  const isSmallScreen = useIsMobile();

  const handleItemClick = (itemId) => {
    navigate(`/inbox/message/${itemId}`);
  };


  if (isCollapsed && isSmallScreen) {
    return (
      <Stack >
        {isComposeMode ? <>Compose</> : <Outlet />}
      </Stack>
    );
  }

  if (isSmallScreen || isCollapsed) {
    return (
      <Stack
        direction="row"
        sx={{ height: "100vh", width: "100%", overflow: "hidden" }}
      >
        {/* <Box
          sx={{
            width: !isCollapsed ? "100%" : "100%",
            borderRight: "1px solid #ddd",
          }}
        > */}
        <TableVirtuoso
          data={emailList}
          style={{ width: !isCollapsed ? "100%" : "40%", height: "100%" }}
          components={{
            Table: (props) => (
              <Table {...props} style={{ width: "100%", minWidth: "100%" }} />
            ),
            // Don't define TableHead or HeaderRow
          }}
          itemContent={(_index, email) => {
            if (isCollapsed && !isSmallScreen) {
              return <EmailItemCollapsed data={email} handleItemClick={handleItemClick} />;
            }
            return <EmailListItemMobile data={email} handleItemClick={handleItemClick} />;
          }}
        />
        {/* </Box> */}
        {/* Right side: Email content */}


        {!isSmallScreen && (
          <Stack
            sx={{
              flex: 1,
              height: "100%",
              overflow: "auto",
            }}
          >
            {isCollapsed && !isComposeMode ? <Outlet /> : <>compose</>}
          </Stack>
        )}

      </Stack>
    )
  }



  return (
    <TableVirtuoso
      data={emailList}
      style={{ width: "100%", height: "100vh" }} // full width + full height
      components={{
        Table: (props) => (
          <Table {...props} style={{ width: "100%", minWidth: "100%" }} />
        ),
      }}
      fixedHeaderContent={() => (
        <TableRow>
          <TableCell>From</TableCell>
          <TableCell>Subject</TableCell>
          <TableCell>Date</TableCell>
          <TableCell>Action</TableCell>
        </TableRow>
      )}
      itemContent={(_index, email) => (
        <>
          <TableCell onClick={() => handleItemClick(email.id)}>{email.from?.name}</TableCell>
          <TableCell onClick={() => handleItemClick(email.id)}>{email.subject}</TableCell>
          <TableCell onClick={() => handleItemClick(email.id)}>{email.createdAt}</TableCell>
          <TableCell><MoreVerticalRegular /></TableCell>

        </>
      )}
    />
  )


  // return (
  //   <Stack style={{ overflowX: "auto" }}>
  //     <DataGrid
  //       items={items}
  //       columns={columns}
  //       sortable
  //       selectionMode="multiselect"
  //       getRowId={(item) => item.id}
  //       focusMode="composite"
  //       style={{ minWidth: "700px" }}
  //     >
  //       <DataGridHeader>
  //         <DataGridRow
  //           selectionCell={{
  //             checkboxIndicator: { "aria-label": "Select all rows" },
  //           }}
  //         >
  //           {({ renderHeaderCell }) => (
  //             <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
  //           )}
  //         </DataGridRow>
  //       </DataGridHeader>
  //       <DataGridBody<Item>>
  //         {({ item, rowId }) => (
  //           <DataGridRow<Item>
  //             key={rowId}
  //             selectionCell={{
  //               checkboxIndicator: { "aria-label": "Select row" },
  //             }}
  //           >
  //             {({ renderCell }) => (
  //               <DataGridCell>{renderCell(item)}</DataGridCell>
  //             )}
  //           </DataGridRow>
  //         )}
  //       </DataGridBody>
  //     </DataGrid>
  //   </Stack>
  // );
};

export default EmailListRenderer;