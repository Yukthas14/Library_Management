# Library Management

A custom Frappe application developed to explore and understand the core concepts of Frappe Framework through a Library Management use case.

## Project Overview

This application was built as a learning project to gain hands-on experience with Frappe development. The implementation follows the official Frappe tutorial and extends it by experimenting with various framework features.

## Features Implemented

### DocType Creation

Implemented DocTypes based on the official Frappe tutorial:

* Library Member
* Library Transaction
* Article (as demonstrated in the tutorial)

Learned how to:

* Create DocTypes using the Frappe UI.
* Define fields and field properties.
* Understand naming and document structures.

## Exploring Different Field Types

Experimented with various field types available in Frappe, including:

* Data
* Int
* Check
* Date
* Select
* Link
* Text
* Table
* Read Only
* Attach
* Currency

This helped in understanding how different field types behave in forms and documents.

## Client-Side Scripting

Explored Client Scripts using JavaScript.

Implemented functionalities such as:

* Responding to form events.
* Validating field values.
* Displaying messages using `frappe.msgprint()`.
* Using hooks like:

  * `refresh`
  * `validate`
  * `onload`

Learned how client-side scripting improves user interaction and form behavior.

## Server-Side Scripting

Explored server-side development using Python.

Learned concepts such as:

* Document events
* Backend validations
* Business logic implementation
* Accessing and modifying documents
* Using Frappe ORM methods

Examples explored include:

* `frappe.get_doc()`
* `frappe.new_doc()`
* `frappe.get_all()`
* `frappe.db.get_value()`
* `frappe.db.set_value()`

## Official Frappe Tutorial Implementation

Followed the official Frappe tutorial:

https://docs.frappe.io/framework/user/en/tutorial/create-a-doctype

Implemented the tutorial examples in the context of a Library Management system to understand:

* Creating DocTypes
* Managing records
* Form customization
* Linking documents
* Document lifecycle

## Technologies Used

* Frappe Framework (v15)
* Python
* JavaScript
* MariaDB
* HTML/CSS
* Git and GitHub

## Learning Outcomes

Through this project, I gained practical knowledge of:

* Frappe application structure
* Creating and customizing DocTypes
* Working with different field types
* Client-side scripting
* Server-side scripting
* Frappe ORM
* Document lifecycle
* Git version control
* Using official Frappe documentation to build applications

## Installation

Clone the repository:

```bash
git clone https://github.com/Yukthas14/library_management.git
```

Install the app:

```bash
cd ~/frappe-bench
bench --site <site-name> install-app library_management
```

Run migrations:

```bash
bench migrate
```

Start the server:

```bash
bench start
```

## Reference

Official Frappe Tutorial:

https://docs.frappe.io/framework/user/en/tutorial/create-a-doctype


