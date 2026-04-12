# New Component: Email Notifications (Nodemailer)

## Overview
This feature will allow the system to send email notifications to users when they register 
or unregister for events.

## Why This is Important
This feature improves user engagement and provides confirmation of registration actions.

## Features
- Sends confirmation email on registration
- Sends cancellation email when unregistered

## Integration Plan
Add emailService.ts to the project, this will trigger emails in the registrationService