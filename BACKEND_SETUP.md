# Backend Setup Guide - Portfolio Website

## Overview
This guide will help you set up the backend functionality for your portfolio website, including email handling and database storage for contact forms and service requests.

## Features
- ✅ Email notifications for new inquiries
- ✅ Database storage for all submissions
- ✅ Form validation and security
- ✅ IP address tracking
- ✅ Timestamp recording
- ✅ Professional email formatting

## Prerequisites
- Web hosting with PHP support (PHP 7.4+)
- MySQL database access
- Email sending capability (SMTP or mail() function)
- Basic knowledge of file management

## Step-by-Step Setup

### 1. Database Setup

#### Option A: Using cPanel (Recommended for beginners)
1. Log into your hosting cPanel
2. Find "MySQL Databases"
3. Create a new database: `portfolio_db`
4. Create a database user and password
5. Add the user to the database with ALL PRIVILEGES
6. Note down the database name, username, and password

#### Option B: Using phpMyAdmin
1. Go to phpMyAdmin in your hosting control panel
2. Click "Databases" tab
3. Create new database: `portfolio_db`
4. Select the database and click "SQL" tab
5. Copy and paste the contents of `database_setup.sql`
6. Click "Go" to execute the SQL

### 2. Configure Backend Files

#### Update `backend.php` with your database credentials:
```php
// Find these lines in backend.php and update with your credentials
private $host = 'localhost';        // Usually localhost
private $db_name = 'portfolio_db';  // Your database name
private $username = 'your_db_user'; // Your database username  
private $password = 'your_db_pass'; // Your database password
```

#### Update email address in `backend.php`:
```php
// Change this to your actual email address
private $to_email = 'moinulislamx@gmail.com';
```

### 3. Test Email Functionality

#### Check if your hosting supports email:
1. Create a simple test file `test_email.php`:
```php
<?php
$to = 'moinulislamx@gmail.com';
$subject = 'Test Email';
$message = 'This is a test email from your portfolio';
$headers = 'From: test@yourdomain.com';

if(mail($to, $subject, $message, $headers)) {
    echo 'Email sent successfully!';
} else {
    echo 'Email sending failed';
}
?>
```

2. Upload and access this file to test email functionality

#### If email doesn't work:
- Contact your hosting provider about email settings
- Consider using SMTP service (Gmail, SendGrid, etc.)
- Alternative: Use a form service like Formspree or Netlify Forms

### 4. Update Frontend JavaScript

#### In `main.js`, find and update the backend URL:
```javascript
// Update the backend URL in your JavaScript files
const backendUrl = 'https://yourdomain.com/backend.php';
```

### 5. Security Considerations

#### Basic Security Measures:
1. **File Permissions**: Set PHP files to 644 permissions
2. **Database Security**: Use strong passwords
3. **Input Validation**: Backend already includes validation
4. **Error Handling**: Errors are logged, not displayed to users

#### Additional Security (Optional):
```php
// Add these to the top of backend.php for extra security
if (!isset($_SERVER['HTTP_REFERER']) || 
    strpos($_SERVER['HTTP_REFERER'], 'yourdomain.com') === false) {
    die('Direct access not allowed');
}
```

### 6. Testing

#### Test Contact Form:
1. Go to your website's contact page
2. Fill out the professional inquiry form
3. Check if you receive email notification
4. Check database for stored entry

#### Test Service Request:
1. Go to Rabeya Electric Shop page
2. Fill out service request form
3. Verify email and database storage

### 7. Monitoring and Maintenance

#### Regular Checks:
- **Weekly**: Test contact forms
- **Monthly**: Check database size and clean old entries
- **Quarterly**: Update backend files if needed

#### Database Maintenance:
```sql
-- Clean old entries (older than 1 year)
DELETE FROM contacts WHERE created_at < DATE_SUB(NOW(), INTERVAL 1 YEAR);
DELETE FROM service_requests WHERE created_at < DATE_SUB(NOW(), INTERVAL 1 YEAR);

-- Check database size
SHOW TABLE STATUS FROM portfolio_db;
```

## Alternative Solutions (If Backend Setup is Complex)

### Option 1: Formspree (Easiest)
1. Go to [formspree.io](https://formspree.io)
2. Create account and form
3. Update your HTML forms to use Formspree endpoint
4. No backend setup required

### Option 2: Netlify Forms
1. Host website on Netlify
2. Add `netlify` attribute to forms
3. Built-in form handling and notifications

### Option 3: Google Sheets Integration
1. Use Google Apps Script
2. Store form submissions in Google Sheets
3. Get email notifications

## Troubleshooting

### Common Issues:

#### "Database connection failed"
- Check database credentials
- Verify database server is running
- Ensure user has proper permissions

#### "Email not sending"
- Check hosting email settings
- Verify email address is correct
- Test with simple PHP mail script

#### "Form not submitting"
- Check JavaScript console for errors
- Verify backend URL is correct
- Test with simple form submission

### Getting Help:
1. Check hosting provider documentation
2. Contact hosting support
3. Check PHP error logs
4. Test with minimal setup first

## Summary

With this backend setup, your portfolio will have:
- ✅ Professional contact form handling
- ✅ Service request management
- ✅ Email notifications
- ✅ Database storage
- ✅ Security measures
- ✅ Easy maintenance

This creates a complete, professional portfolio system that can handle business inquiries and job applications effectively!