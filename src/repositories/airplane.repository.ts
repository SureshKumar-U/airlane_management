import { ModelStatic } from 'sequelize';
const Airplane = require('../models/airplane') as ModelStatic<any>;

class AirplaneRepo{
      private model: ModelStati
    constructor(){
        this.model = Airplane
    }
}