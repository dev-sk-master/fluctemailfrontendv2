import { Avatar, Button, Divider, Menu, MenuItem, MenuList, MenuPopover, MenuTrigger } from "@fluentui/react-components";
import { Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";



const UserManagementMenu = () => {

  const navigate = useNavigate();

  return (
    <Stack>
      <Menu positioning={{ autoSize: true }}>
        <MenuTrigger disableButtonEnhancement>
          <Button appearance="transparent">
            <Avatar
              name="Dev Sk"
            />
          </Button>
        </MenuTrigger>

        <MenuPopover>
          <MenuItem disabled>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                padding: 5,
              }}
            >
              <Avatar
                name={'Dev Sk'}
              />
              <div>
                <div style={{ fontWeight: 600 }}>Dev Sk</div>
                <div >
                  devsk@nautixsolutions.com
                </div>
              </div>
            </div>
          </MenuItem>

          <MenuItem onClick={() => navigate('/')}>
            View profile
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => navigate('/')}>Sign out</MenuItem>
        </MenuPopover>
      </Menu>

    </Stack>
  );
};

export default UserManagementMenu;
