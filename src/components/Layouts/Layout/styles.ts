import { makeStyles, tokens } from '@fluentui/react-components';


export const useStyles = makeStyles({
  header: {
    backgroundColor: tokens.colorBrandBackground,
    color: tokens.colorNeutralForegroundInverted
  },
   footer: {
    backgroundColor: tokens.colorBrandBackground,
    color: tokens.colorNeutralForegroundInverted
  },
  iconButton: { // renamed for clarity
    color: tokens.colorNeutralForegroundInverted,
    '&:hover': {
      color: tokens.colorNeutralForegroundInverted, // keep same on hover
    },
    '&:active': {
      color: tokens.colorNeutralForegroundInverted, // keep same on pressed
    },
  },
});