# Copyright (c) 2026, yukdha and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document


class Server(Document):
    pass
	# def validate(self):
	# 	frappe.msgprint("Hello my name is {}".format(
    #     self.first_name + " " + self.middle_name + " " + self.last_name
    # )
    
	# def validate(self):
	# 	self.get_document()
	# def get_document(self):
	# 	doc = frappe.get_doc("Client",self.client_side_doc)
	# 	frappe.msgprint("The first name is {0} and age is {1}".format(
    #     doc.first_name,
    #     doc.age
    # ))
    

	# def validate(self):
	# 	self.new_document()
	# def new_document(self):
	# 	doc = frappe.new_doc('Client')
	# 	doc.first_name = 'Yuktha '
	# 	doc.last_name = ' S' 
	# 	doc.age  = '22'
	# 	doc.insert ()

    
	# def validate(self):
	# 	self.db_get_document()
	# def db_get_document(self):
	# 	first_name, age = frappe.db.get_value(doctype,name,)