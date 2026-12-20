import React, { useRef, useState, useContext, useEffect } from 'react';
import Avatar from '@material-ui/core/Avatar';
import Button from '@material-ui/core/Button';
import CssBaseline from '@material-ui/core/CssBaseline';
// import TextField from '@material-ui/core/TextField';
import { TextField, InputAdornment } from "@material-ui/core";
import Grid from '@material-ui/core/Grid';
import Link from '@material-ui/core/Link';
import { Switch, Route } from 'react-router-dom';
// import Dialog from '@material-ui/core/Dialog';
// import DialogTitle from '@material-ui/core/DialogTitle';
import LockOutlinedIcon from '@material-ui/icons/LockOutlined';
import Typography from '@material-ui/core/Typography';
import { makeStyles } from '@material-ui/core/styles';
import globalStyles from "assets/globalStyles";
import Container from '@material-ui/core/Container';
// import SignUp from "../Login/SignUp.js";
// import ForgotPassword from "./ForgotPassword.js";
import { useHistory } from "react-router-dom";
import { UserContext } from "../../UserContext";
import axios from "axios";
import {red, green, blue } from '@material-ui/core/colors';
import { DesktopWindows } from '@material-ui/icons';
import { isMobile, cdRefresh, specialSetPos, encrypt, clearBackupData, downloadApk } from "views/functions.js"
import {setTab} from "CustomComponents/CricDreamTabs.js"
import { CricDreamLogo } from 'CustomComponents/CustomComponents.js';
import { BlankArea } from 'CustomComponents/CustomComponents';
import VisibilityIcon from '@material-ui/icons/Visibility';
import VisibilityOffIcon from '@material-ui/icons/VisibilityOff';

//const open = require('open');

const useStyles = makeStyles((theme) => ({
  card: {
    marginTop: theme.spacing(3),
    marginBottom: theme.spacing(3),
    padding: theme.spacing(3),
    backgroundColor: '#fff',
    border: '1px solid #D5E3EC',
    borderTop: '4px solid #4DB8F0',
    borderRadius: 14,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  links: {
    textAlign: 'right',
    marginTop: theme.spacing(0.5),
  },
  paper: {
    marginTop: theme.spacing(8),
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  android: {
    marginRight: theme.spacing(1),
  },
  avatar: {
    margin: theme.spacing(1),
    backgroundColor: theme.palette.secondary.main,
  },
  download: {
    fontSize: theme.typography.pxToRem(18),
    fontWeight: theme.typography.fontWeightBold,
    // color: yellow[900]
  },
  downloadButon: {
  },
  form: {
    width: '100%', // Fix IE 11 issue.
    marginTop: theme.spacing(1),
  },
  submit: {
    margin: theme.spacing(2.5, 0, 0),
  },
  error:  {
      // right: 0,
      fontSize: '12px',
      color: red[700],
      // position: 'absolute',
      alignItems: 'center',
      marginTop: '0px',
  },
  error:  {
    // right: 0,
    fontSize: '12px',
    color: blue[700],
    // position: 'absolute',
    alignItems: 'center',
    marginTop: '0px',
},
}));

const handleSubmit = e => {
  e.preventDefault();
};

export default function SignIn() {
  const classes = useStyles();
  const gClasses = globalStyles();
  const history = useHistory();
  const [userName, setUserName] = useState();
  const [password, setPassword] = useState();
  // const [showPage, setShowPage] = useState(true);
  // const { setUser } = useContext(UserContext);
  const [ errorMessage, setErrorMessage ] = useState({msg: "", isError: false });
  const [ downloadMessage, setDownloadMessage ] = useState("");
  // const [errorFound, setErrorFound] = useState(false);

  useEffect(() => {
    if (window.localStorage.getItem("logout")) {
      localStorage.clear();
    }
    if (window.localStorage.getItem("uid")) {
      // setUser({ uid: window.localStorage.getItem("uid"), admin: window.localStorage.getItem("admin") })
      // history.push("/admin")
    } else {
      // setShowPage(true)
    }
  });

  function setError(msg, isError) {
    setErrorMessage({msg: msg, isError: isError});
  }

  function handleForgot() {
    //console.log("Call forgot password here")
    // history.push('/admin/emailpassword');
    sessionStorage.setItem("currentLogin", "RESET");
    cdRefresh();
  }
  
  function handleForgotName() {
    sessionStorage.setItem("currentLogin", "FORGOTNAME");
    cdRefresh();
  }
  
  
  function handleRegister() {
    //console.log("Call for register here");
    // history.push("/admin/register")
    sessionStorage.setItem("currentLogin", "SIGNUP");
    cdRefresh();
  }

  const handleClick = async () => {
    let myUserName = document.getElementById("userName").value;
    let myPassword = document.getElementById("password").value;
    setUserName(myUserName);
    setPassword(myPassword);

    let response = ""
    try { 
      let enPassword = encrypt(myPassword);
      response = await axios.get(`${process.env.REACT_APP_AXIOS_BASEPATH}/user/criclogin/${myUserName}/${enPassword}`); 
      setError("", false);
    } catch (err) {
      setError("Invalid Username / Password", true);
    }
    // console.log("Signinresponse", response.data);
    if (response.status === 200) {
      let myUID = response.data.uid;
      let userPlan = response.data.userPlan; 
      response = await axios.get(`${process.env.REACT_APP_AXIOS_BASEPATH}/group/default/${myUID}`);
      // console.log("default respose", response.data);
      // SAMPLE OUTPUT
      // {"uid":"8","gid":2,"displayName":"Salgia Super Stars",
      // "groupName":"Happy Home Society Grp 2","tournament":"ENGAUST20","ismember":true,"admin":true}
      window.localStorage.setItem("uid", myUID)
      window.localStorage.setItem("gid", response.data.gid);
      window.localStorage.setItem("displayName", response.data.displayName);
      window.localStorage.setItem("userName", response.data.userName);
      window.localStorage.setItem("groupName", response.data.groupName);
      window.localStorage.setItem("tournament", response.data.tournament);
      window.localStorage.setItem("admin", response.data.admin)
      window.localStorage.setItem("userPlan", userPlan);
      window.localStorage.setItem("SNG", "");
      window.localStorage.setItem("cGroup", "");
      clearBackupData();

      // setUser({ uid: myUID, admin: response.data.admin });
      // cdRefresh(true);
      //let newPos = specialSetPos();
      //if (newPos < 0) newPos = 0;
      // let newPos = (response.data.gid > 0) ? process.env.REACT_APP_DASHBOARD : process.env.REACT_APP_GROUP;
      // console.log(`User is ${localStorage.getItem("uid")}`)
      setTab(process.env.REACT_APP_HOME);
    }

  }
  
  async function handleAndroid() {

    // opens the url in the default browser 
    var myURL = `${process.env.REACT_APP_APLSERVER}/viraag/binarylatest/APL`;
    try {
      await window.open(myURL, '_blank', 'noreferrer');
    }
    catch(e) {
     console.log(e); 
    }
    return;
    
    try {
      setDownloadMessage("APL Android app download started. Please wait...")
      // console.log("Download Android app");
      await downloadApk();
      setDownloadMessage("APL Android app download complete.")
      // console.log("APK has to be downloaded");
    } catch (e) {
      setDownloadMessage("Error encountered while downloading APL Android app", true)
    }
  }

  function handleIos() {
    console.log("Download IOS app");
  }


  function DisplayDownload() {
    if (process.env.REACT_APP_DEVICE !== "WEB") return null;

    let androidImage = `${process.env.PUBLIC_URL}/image/ANDROID.JPG`;
    let iosImage = `${process.env.PUBLIC_URL}/image/IOS.JPG`;
    return (
      <div align="center">
      <Typography className={gClasses.message18}>Download the official app</Typography>
      <BlankArea />
      <Typography className={gClasses.nonerror} align="center">{downloadMessage}</Typography>
      <Grid key="jp1" container align="center">
        <Grid item xs={12} sm={12} md={12} lg={12} >
        <button><img src={androidImage} alt="my image" onClick={handleAndroid} /></button>
        </Grid>
        {/* <Grid item className={classes.downloadButon} xs={6} sm={6} md={6} lg={6} >
        <button disabled><img src={iosImage}  alt="my image" onClick={handleIos} /></button>
        </Grid> */}
      </Grid>
      </div>
    )  
  } 

  
  const [showPassword, setShowPassword] = useState(false);

  function handleVisibility(visible) {
    let myName = document.getElementById("userName").value;
    let myPassword = document.getElementById("password").value;
    setUserName(myName);
    setPassword(myPassword);
    setShowPassword(visible);
  }

  function NonMobile() {
    return (
      <TextField variant="outlined" required fullWidth
        id="password" label="Password" type="password"
        defaultValue={password}
        // onChange={(event) => setPassword(event.target.value)}
      />
    )
  }

  
  function PwdVisible() {
    console.log("IN visisble");
    return (
      <TextField variant="outlined" required fullWidth
        id="password" label="Password" type="text"
        defaultValue={password}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <VisibilityOffIcon onClick={() => { handleVisibility(false); }} />
            </InputAdornment>
          ),
        }}
      />
    )
  }

  function PwdNotVisible() {
    console.log("In non visisble")
    return (
      <TextField variant="outlined" required fullWidth
        id="password" label="Password" type="password"
        defaultValue={password}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <VisibilityIcon onClick={() => { handleVisibility(true); }} />
            </InputAdornment>
          ),
        }}
      />
    )

  }

  function GetPassword() {
    let itIsMobile = isMobile();
    console.log("Mobile", itIsMobile)
    if (itIsMobile) {
      if (showPassword) 
        return <PwdVisible />
      else
        return <PwdNotVisible />
    } else {
      return <NonMobile />
    }
  }


  return (
    <div className="apl-auth">
    <Container component="main" maxWidth="xs">
      <CssBaseline />
      <div style={{ color: '#0B3552', padding: '8px 4px 22px' }}>
        <div className="apl-auth-brand">
          <img src={`${process.env.PUBLIC_URL}/APLLOGO1.JPG`} alt="APL logo" />
          <div>
            <div className="name" style={{ color: '#0B3552' }}>APL</div>
            <div className="tag" style={{ color: '#0A5C8A' }}>Auction Premier League</div>
          </div>
        </div>
        <Typography component="p" style={{ fontFamily: '"Barlow Semi Condensed", sans-serif', fontWeight: 700, fontSize: '1.9rem', lineHeight: 1.05, marginTop: 18, color: '#0B3552' }}>
          Build your dream XI.<br />Win the auction.
        </Typography>
      </div>
      <div className="apl-auth-card">
        <Typography component="h1" variant="h5">Welcome back</Typography>
        <Typography style={{ color: '#5B6B64', marginBottom: 12 }}>Sign in to join your league.</Typography>
        <form className={gClasses.form} onSubmit={handleSubmit} noValidate>
          <TextField
            // autoComplete="fname"
            id="userName"
            label="User Name"
            // name="userName"
            variant="outlined"
            required
            fullWidth
            defaultValue={userName}
            // autoFocus
            // onChange={(event) => setUserName(event.target.value)}
          />
          <Typography className={classes.links}>
              <Link href="#" onClick={handleForgotName} variant="body2">
              Forgot user name?
              </Link>
            </Typography>
          <BlankArea />
          <GetPassword />
          <div>
            <Typography className={(errorMessage.isError) ? gClasses.error : gClasses.nonerror} align="left">{errorMessage.msg}</Typography>
            <Typography className={classes.links}>
              <Link href="#" onClick={handleForgot} variant="body2">
              Forgot password?
              </Link>
            </Typography>
          </div>
          <Button 
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            size="large"
            className={classes.submit}
            onClick={handleClick}
          >
            Sign in
          </Button>
        </form>
        <div className="apl-divider">New here?</div>
        <Button
          fullWidth
          variant="outlined"
          color="primary"
          onClick={handleRegister}
        >
          Create account
        </Button>
        <BlankArea />
        <DisplayDownload />
      </div>
    </Container>
    </div>
  );
}
