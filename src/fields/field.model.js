'use strict';

import mongoose from "mongoose";

const fieldSchema = new mongoose.Schema(
    {
        fieldName:{
            type: String,
            required: [true, "nombre is required"],
            trim: true,
            maxLength: [100, "nombre no puede exceder 100 characters"]
        },

        fieldType:{
            type: String,
            required: [true, "fieldType is required"],
            enum:{
                values: ['NATURAL','SINTETICA','CONCRETO'],
                message: "fieldType debe ser NATURAL, SINTETICA o CONCRETO"
            },

        },

        capacity:{
            type: String,
            required: [true, "capacity is REQUERIDA"],
            enum:{
                values: ['FUTBOL_5','FUTBOL_7','FUTBOL_11'],
                message: "capacity debe ser FUTBOL_5, FUTBOL_7 o FUTBOL_11"
            }
        },

        pricePerHour:{
            type: Number,
            required: [true, "el precio por hora es requerido"],
            min: [0, "el precio debe ser mayor o igual a 0"]
        },

        description:{
            type: String,
            trim: true,
            maxLength: [500, "description no puede exceder 500 characters"]
        },

        photo:{
            type: String,
            default: null
        },

        isActive:{
            type: Boolean,
            default: true
        },
    },

    {
        timestamps: true,
        versionKey: false
    }
)

fieldSchema.index({isActive: 1});
fieldSchema.index({fieldType: 1});
fieldSchema.index({isActive: 1, fieldType: 1});

export default mongoose.model("Field", fieldSchema);