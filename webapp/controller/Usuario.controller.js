sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageBox, MessageToast) {
    "use strict";

    return Controller.extend("iprovidergestionarusuarios.controller.Usuario", {
        
        onInit: function () {
            // Crear modelo JSON con datos de prueba
            var oData = {
                // Datos del formulario
                usuarioSAP: "",
                nombre: "",
                apellido: "",
                email: "",
                
                // Estados de botones
                editarHabilitado: false,
                guardarHabilitado: false,
                eliminarHabilitado: false,
                
                // Lista de usuarios (datos de prueba)
                usuarios: [
                    {
                        codigoSAP: "JANDRES",
                        nombres: "Junior",
                        apellidos: "Andres",
                        cargo: "",
                        email: "jandres@csticorp.biz",
                        lineaComercial: ""
                    },
                    {
                        codigoSAP: "RLAZO",
                        nombres: "Ronee",
                        apellidos: "Lazo",
                        cargo: "",
                        email: "rlazo@csticorp.biz",
                        lineaComercial: ""
                    },
                    {
                        codigoSAP: "RCOTARATE",
                        nombres: "Rhusbel",
                        apellidos: "Cotarate",
                        cargo: "",
                        email: "rcotarate@copeinca.com.pe",
                        lineaComercial: ""
                    },
                    {
                        codigoSAP: "PPRINCIPE2",
                        nombres: "Pavel",
                        apellidos: "Principe Orosco",
                        cargo: "",
                        email: "pprincipe.cons@gmail.com",
                        lineaComercial: ""
                    },
                    {
                        codigoSAP: "TTICONAP",
                        nombres: "Tania",
                        apellidos: "Ticona",
                        cargo: "",
                        email: "tticona@copeinca.com.pe",
                        lineaComercial: ""
                    },
                    {
                        codigoSAP: "",
                        nombres: "Julio",
                        apellidos: "Aquino",
                        cargo: "",
                        email: "jaquinop@copeinca.com.pe",
                        lineaComercial: ""
                    },
                    {
                        codigoSAP: "RGUTIERREZ",
                        nombres: "Rosa",
                        apellidos: "Gutierrez",
                        cargo: "",
                        email: "rgutierrez@copeinca.com.pe",
                        lineaComercial: ""
                    },
                    {
                        codigoSAP: "AMAYTA",
                        nombres: "Abel",
                        apellidos: "Mayta",
                        cargo: "",
                        email: "amayta@copeinca.com.pe",
                        lineaComercial: ""
                    },
                    {
                        codigoSAP: "GARENAS",
                        nombres: "Giancarlo",
                        apellidos: "Arenas",
                        cargo: "",
                        email: "garenas@copeinca.com.pe",
                        lineaComercial: ""
                    },
                    {
                        codigoSAP: "RALIAGA",
                        nombres: "Raul",
                        apellidos: "Aliaga",
                        cargo: "",
                        email: "raliaga@copeinca.com.pe",
                        lineaComercial: ""
                    },
                    {
                        codigoSAP: "LFERNANDEZ",
                        nombres: "Livia",
                        apellidos: "Fernandez",
                        cargo: "",
                        email: "lifernandez@copeinca.com.pe",
                        lineaComercial: ""
                    }
                ]
            };
            
            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel, "usuario");
            
            // Variable para modo edición
            this._modoEdicion = false;
            this._usuarioSeleccionado = null;
        },
        
        onAgregar: function () {
            // Limpiar el formulario
            var oModel = this.getView().getModel("usuario");
            oModel.setProperty("/usuarioSAP", "");
            oModel.setProperty("/nombre", "");
            oModel.setProperty("/apellido", "");
            oModel.setProperty("/email", "");
            
            // Habilitar botón guardar
            oModel.setProperty("/guardarHabilitado", true);
            oModel.setProperty("/editarHabilitado", false);
            oModel.setProperty("/eliminarHabilitado", false);
            
            this._modoEdicion = false;
            
            // Limpiar selección en la tabla
            var oTable = this.byId("tablaUsuarios");
            oTable.removeSelections(true);
            
            MessageToast.show("Complete los datos del nuevo usuario");
        },
        
        onEditar: function () {
            var oModel = this.getView().getModel("usuario");
            
            if (!this._usuarioSeleccionado) {
                MessageBox.warning("Debe seleccionar un usuario de la lista");
                return;
            }
            
            this._modoEdicion = true;
            oModel.setProperty("/guardarHabilitado", true);
            
            MessageToast.show("Puede editar los datos del usuario");
        },
        
        onGuardar: function () {
            var oModel = this.getView().getModel("usuario");
            var sUsuarioSAP = oModel.getProperty("/usuarioSAP");
            var sNombre = oModel.getProperty("/nombre");
            var sApellido = oModel.getProperty("/apellido");
            var sEmail = oModel.getProperty("/email");
            
            // Validar campos requeridos
            if (!sUsuarioSAP || !sNombre || !sApellido || !sEmail) {
                MessageBox.error("Todos los campos son obligatorios");
                return;
            }
            
            // Validar formato de email
            var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(sEmail)) {
                MessageBox.error("El formato del email no es válido");
                return;
            }
            
            var aUsuarios = oModel.getProperty("/usuarios");
            
            if (this._modoEdicion && this._usuarioSeleccionado !== null) {
                // Modo edición - actualizar usuario existente
                aUsuarios[this._usuarioSeleccionado].codigoSAP = sUsuarioSAP;
                aUsuarios[this._usuarioSeleccionado].nombres = sNombre;
                aUsuarios[this._usuarioSeleccionado].apellidos = sApellido;
                aUsuarios[this._usuarioSeleccionado].email = sEmail;
                
                MessageToast.show("Usuario actualizado correctamente");
            } else {
                // Modo agregar - crear nuevo usuario
                var oNuevoUsuario = {
                    codigoSAP: sUsuarioSAP,
                    nombres: sNombre,
                    apellidos: sApellido,
                    cargo: "",
                    email: sEmail,
                    lineaComercial: ""
                };
                
                aUsuarios.push(oNuevoUsuario);
                MessageToast.show("Usuario agregado correctamente");
            }
            
            oModel.setProperty("/usuarios", aUsuarios);
            
            // Limpiar formulario y resetear estados
            this.onCancelar();
        },
        
        onEliminar: function () {
            if (this._usuarioSeleccionado === null) {
                MessageBox.warning("Debe seleccionar un usuario de la lista");
                return;
            }
            
            var that = this;
            MessageBox.confirm("¿Está seguro que desea eliminar este usuario?", {
                onClose: function (sAction) {
                    if (sAction === MessageBox.Action.OK) {
                        var oModel = that.getView().getModel("usuario");
                        var aUsuarios = oModel.getProperty("/usuarios");
                        
                        // Eliminar usuario
                        aUsuarios.splice(that._usuarioSeleccionado, 1);
                        oModel.setProperty("/usuarios", aUsuarios);
                        
                        // Limpiar formulario y resetear estados
                        that.onCancelar();
                        
                        MessageToast.show("Usuario eliminado correctamente");
                    }
                }
            });
        },
        
        onCancelar: function () {
            var oModel = this.getView().getModel("usuario");
            
            // Limpiar formulario
            oModel.setProperty("/usuarioSAP", "");
            oModel.setProperty("/nombre", "");
            oModel.setProperty("/apellido", "");
            oModel.setProperty("/email", "");
            
            // Resetear estados
            oModel.setProperty("/editarHabilitado", false);
            oModel.setProperty("/guardarHabilitado", false);
            oModel.setProperty("/eliminarHabilitado", false);
            
            this._modoEdicion = false;
            this._usuarioSeleccionado = null;
            
            // Limpiar selección en la tabla
            var oTable = this.byId("tablaUsuarios");
            oTable.removeSelections(true);
            
            MessageToast.show("Operación cancelada");
        },
        
        onSelectionChange: function (oEvent) {
            var oTable = oEvent.getSource();
            var aSelectedItems = oTable.getSelectedItems();
            
            if (aSelectedItems.length > 0) {
                var oSelectedItem = aSelectedItems[0];
                var oContext = oSelectedItem.getBindingContext("usuario");
                var sPath = oContext.getPath();
                var iIndex = parseInt(sPath.split("/")[2]);
                
                this._usuarioSeleccionado = iIndex;
                
                var oModel = this.getView().getModel("usuario");
                var oUsuario = oModel.getProperty(sPath);
                
                // Cargar datos en el formulario
                oModel.setProperty("/usuarioSAP", oUsuario.codigoSAP);
                oModel.setProperty("/nombre", oUsuario.nombres);
                oModel.setProperty("/apellido", oUsuario.apellidos);
                oModel.setProperty("/email", oUsuario.email);
                
                // Habilitar botones de editar y eliminar
                oModel.setProperty("/editarHabilitado", true);
                oModel.setProperty("/eliminarHabilitado", true);
                oModel.setProperty("/guardarHabilitado", false);
            } else {
                this._usuarioSeleccionado = null;
                var oModel = this.getView().getModel("usuario");
                oModel.setProperty("/editarHabilitado", false);
                oModel.setProperty("/eliminarHabilitado", false);
            }
        }
    });
});