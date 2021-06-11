import React, { useState } from 'react';
import './Contacts.scss';
import TextField from '@material-ui/core/TextField';
import Grid from '@material-ui/core/Grid';
import RoomIcon from '@material-ui/icons/Room';
import TwitterIcon from '@material-ui/icons/Twitter';
import LinkedInIcon from '@material-ui/icons/LinkedIn';
import WhatsAppIcon from '@material-ui/icons/WhatsApp';
import ContactMailIcon from '@material-ui/icons/ContactMail';
import CallIcon from '@material-ui/icons/Call';
import Button from '@material-ui/core/Button';
import FacebookIcon from '@material-ui/icons/Facebook';


const Contacts = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [msg, setMsg] = useState("");
    const [error, setError] = useState(false);
    const [sub, setSub] = useState(false);

    const nameHandler = (event) => {
        setName(event.target.value);
        setError(false);
        setSub(false);
    }

    const emailHandler = (event) => {
        setEmail(event.target.value);
        setError(false);
        setSub(false);
    }

    const subjectHandler = (event) => {
        setSubject(event.target.value);
        setError(false);
        setSub(false);
    }

    const msgHandler = (event) => {
        setMsg(event.target.value);
        setError(false);
        setSub(false);
    }

    const submitHandler = () => {
        if(name&&email&&subject&&msg) {
            setSub(true);
            setName("");
            setEmail("");
            setMsg("");
            setSubject("");
        }
        else {
            setError(true);
        }
        
    }


    return (
        <div className="contacts">
            <h2>CONTACT US</h2>
            <Grid container spacing={3}><div className="Content_Space"></div></Grid>
            <Grid container spacing={3}>
                <Grid item xs={1}></Grid>
                <Grid item xs={1}></Grid>
                <Grid item xs={3}>
                        <h3>Turf Bookings</h3>
                        <p>We are thankful for choosing the platform for Bookings. For any future enquiry and offline bookings you can write us or may reach out to us at our premises. The working hours are from 9:00 AM to 7:00 PM.</p>
                        <FacebookIcon />
                        <TwitterIcon />
                        <LinkedInIcon />
                        <WhatsAppIcon />
                </Grid>
                <Grid item xs={2}>
                            <Grid container spacing={0}>
                                <Grid item xs={2}><RoomIcon /></Grid >
                                <Grid item xs={9}><p>A108 Adam Street New York, NY 535022</p></Grid>
                                <Grid item xs={1}></Grid>
                                <Grid item xs={2}><ContactMailIcon /></Grid >
                                <Grid item xs={9}> <p>abc@gmail.com</p></Grid>
                                <Grid item xs={1}></Grid>
                                <Grid item xs={2}><CallIcon /></Grid >
                                <Grid item xs={9}><p>+91 88*********</p></Grid>
                            </Grid>
                </Grid>
                <Grid item xs={3}>
                        <Grid container spacing={1}>
                            <Grid item xs={12}> 
                                <TextField
                                    value={name}
                                    id="name"
                                    label=""
                                    placeholder="Your name"
                                    fullWidth={true}
                                    onChange={nameHandler}
                                    error={error&&!name}
                                />
                            </Grid>
                            <Grid item xs={12}> 
                                <TextField
                                    value={email}
                                    id="email"
                                    label=""
                                    placeholder="Your Email"
                                    fullWidth={true}
                                    onChange={emailHandler}
                                    error={error&&!email}
                                />
                            </Grid>
                            <Grid item xs={12}> 
                                <TextField
                                    value={subject}
                                    id="subject"
                                    label=""
                                    placeholder="Subject"
                                    fullWidth={true}
                                    onChange={subjectHandler}
                                    error={error&&!subject}
                                />
                            </Grid>
                            <Grid item xs={12}> 
                                <TextField
                                    id="message"
                                    multiline
                                    value={msg}
                                    rows={4}
                                    placeholder="Message"
                                    fullWidth={true}
                                    onChange={msgHandler}
                                    error={error&&!msg}
                                />
                            </Grid>
                            <Grid item xs={12}> 
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        onClick={submitHandler}
                                    >
                                    Send Message
                                    </Button>
                                    {sub&&<p>Thanks for contacting us. We will respond ASAP.</p>}
                                    {error&&<p>Enter all the enteries.</p>}
                            </Grid>
                            <Grid item xs={1}></Grid>
                        </Grid>
                </Grid>
            </Grid>
           
        </div>
    );
}

export default Contacts   
