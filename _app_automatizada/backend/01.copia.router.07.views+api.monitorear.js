import controlador from './lib/07.views+api.monitorear/controller.js';

export default {
	
	//@route('/monitorear')
	//@method(['get'])
	monitorear: function(req,res){
		controlador.monitorear(req,res);
	},
  
	//@route('/api/monitor')
	//@method(['get'])
	api: function(req,res){
		controlador.api(req,res);
	}
	
};