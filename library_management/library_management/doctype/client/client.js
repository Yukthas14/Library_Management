// Copyright (c) 2026, yukdha and contributors
// For license information, please see license.txt

// frappe.ui.form.on("Client", {
	// refresh: function(frm) {
    //     frappe.msgprint("Hello Refresh Event")
	// },
	// onload: function(frm) {
    //     frappe.msgprint("Hello Onload Event")
	// },
	// validate: function(frm) {
    //     frappe.throw("Hello Validate Event")
	// },
	// enable: function(frm) {
    //     frappe.msgprint("Hello Enable Event")
	// },
	// age: function(frm){
	// 	frappe.msgprint("Hello from age field event")
	// },
	// before_cancel: function(frm){
	// 	frappe.throw("Hello from before cancel event")
	// },
	// after_cancel: function(frm){
	// 	frappe.throw("Hello from after cancel event")
	// }

// });

// frappe.ui.form.on('Family Mem',{
// 	name1: function(frm){
// 		frappe.msgprint("Hello Child table event")
// 	}
// })

// frappe.ui.form.on("Client", {
//     before_save: function(frm) {
//         frappe.msgprint("The full name is '{0}'", [
//     frm.doc.first_name + "" +
//     frm.doc.middle_name + "" +
//     frm.doc.last_name])
// }
// });

// frappe.ui.form.on('Client',{
// 	refresh: function(frm){
// 	// 	frm.set_intro('Now u can create a new client side scripting doctype')
// 	}
// 	if (frm.is_new()){
// 		frm.set_intro('Now u can create a new client side scripting doctype')

// 	}
// }
// });

frappe.ui.form.on('Client',{
	// validate: function(frm){
	// 	frm.set_value('full_name',frm.doc.first_name+" "+frm.doc.middle_name+" "+frm.doc.last_name)
	// }

	// enable: function(frm){
	// 	// frm.set_df_property('first_name','reqd',1)
	// 	frm.toggle_reqd('age',true)
	// }

	
    refresh: function(frm) {
        
        frm.add_custom_button("Click Me Button", () => {
            
            frappe.msgprint("You clicked me!")
        });
    }
});

