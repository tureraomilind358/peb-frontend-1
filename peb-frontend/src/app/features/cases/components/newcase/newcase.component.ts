import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';

@Component({
  selector: 'app-newcase',
  templateUrl: './newcase.component.html',
  styleUrls: ['./newcase.component.css']
})
export class NewcaseComponent implements OnInit {

  formSections: any[] = [

    /* =========================
        PHYSICIAN INFORMATION
    ========================== */

    {
      id: 'physicianInformation',

      title: 'Physician Information',

      icon: 'medical_services',

      fields: [

        {
          type: 'text',
          label: 'Physician First Name',
          controlName: 'physFirstName',
          placeholder: 'First Name',
          required: true
        },

        {
          type: 'text',
          label: 'Physician Last Name',
          controlName: 'physLastName',
          placeholder: 'Last Name',
          required: true
        },

        {
          type: 'text',
          label: 'Physician Number',
          controlName: 'physNumber',
          placeholder: '000-000-0000'
        },

        {
          type: 'text',
          label: 'Physician Fax',
          controlName: 'physFax',
          placeholder: '000-000-0000',
          required: true
        },

        {
          type: 'text',
          label: 'Physician External ID',
          controlName: 'physExtId',
          placeholder: 'XXXXXXX'
        },

        {
          type: 'text',
          label: 'Physician Address',
          controlName: 'physAddress',
          placeholder: 'Street Address',
          required: true
        },

        {
          type: 'text',
          label: 'Physician City',
          controlName: 'physCity',
          placeholder: 'City',
          required: true
        },

        {
          type: 'text',
          label: 'Physician State',
          controlName: 'physState',
          placeholder: 'State',
          required: true
        },

        {
          type: 'text',
          label: 'Physician NPI',
          controlName: 'physNpi',
          placeholder: '1234567890',
          required: true
        },

        {
          type: 'text',
          label: 'Physician TIN',
          controlName: 'physTin',
          placeholder: 'XXXXXXXXX'
        },

        {
          type: 'text',
          label: 'Zip Code',
          controlName: 'physZip',
          placeholder: 'Zipcode',
          required: true
        }

      ]
    },

    /* =========================
        ORDERING PHYSICIAN
    ========================== */

    {
      id: 'orderingPhysicianInformation',

      title: 'Ordering Physician Information',

      icon: 'stethoscope',

      fields: [

        {
          type: 'text',
          label: 'Ordering Physician First Name',
          controlName: 'ordPhysFirstName',
          placeholder: 'First Name'
        },

        {
          type: 'text',
          label: 'Ordering Physician Last Name',
          controlName: 'ordPhysLastName',
          placeholder: 'Last Name'
        },

        {
          type: 'text',
          label: 'Ordering Physician Number',
          controlName: 'ordPhysNumber',
          placeholder: '000-000-0000'
        },

        {
          type: 'text',
          label: 'Ordering Physician Fax',
          controlName: 'ordPhysFax',
          placeholder: '000-000-0000'
        },

        {
          type: 'text',
          label: 'Ordering Physician External ID',
          controlName: 'ordPhysExtId',
          placeholder: 'XXXXXXX'
        },

        {
          type: 'text',
          label: 'Ordering Physician Address',
          controlName: 'ordPhysAddress',
          placeholder: 'Street Address'
        },

        {
          type: 'text',
          label: 'Ordering Physician City',
          controlName: 'ordPhysCity',
          placeholder: 'City'
        },

        {
          type: 'text',
          label: 'Ordering Physician State',
          controlName: 'ordPhysState',
          placeholder: 'State'
        },

        {
          type: 'text',
          label: 'Ordering Physician NPI',
          controlName: 'ordPhysNpi',
          placeholder: '1234567890'
        },

        {
          type: 'text',
          label: 'Ordering Physician TIN',
          controlName: 'ordPhysTin',
          placeholder: 'XXXXXXXXX'
        },

        {
          type: 'text',
          label: 'Ordering Physician Zip Code',
          controlName: 'ordPhysZip',
          placeholder: 'Zipcode'
        }

      ]
    },

    /* =========================
        PATIENT INFORMATION
    ========================== */

    {
      id: 'patientInformation',

      title: 'Patient Information',

      icon: 'person',

      fields: [

        {
          type: 'text',
          label: 'Patient First Name',
          controlName: 'patFirstName',
          placeholder: 'First Name',
          required: true
        },

        {
          type: 'text',
          label: 'Patient Middle Name',
          controlName: 'patMiddleName',
          placeholder: 'Middle Name'
        },

        {
          type: 'text',
          label: 'Patient Last Name',
          controlName: 'patLastName',
          placeholder: 'Last Name',
          required: true
        },

        {
          type: 'text',
          label: 'Patient ID',
          controlName: 'patientId',
          placeholder: 'XXXXXXXXXXX',
          required: true
        },

        {
          type: 'date',
          label: 'Date of Birth',
          controlName: 'dob',
          required: true
        },

        {
          type: 'radio',
          label: 'Gender',
          controlName: 'gender',
          required: true,

          options: [
            { label: 'Male', value: 'Male' },
            { label: 'Female', value: 'Female' },
            { label: 'Other', value: 'Other' },
            { label: 'Unknown', value: 'Unknown' }
          ]
        },

        {
          type: 'text',
          label: 'Phone Number',
          controlName: 'patientPhone',
          placeholder: '000-000-0000'
        },

        {
          type: 'textarea',
          label: 'Notes',
          controlName: 'patientNotes',
          placeholder: 'Clinical notes, special instructions...',
          rows: 3,
          fullWidth: true
        }

      ]
    },

    /* =========================
        SERVICE & FACILITY
    ========================== */

    {
      id: 'serviceFacility',

      title: 'Service & Facility Information',

      icon: 'business',

      fields: [

        {
          type: 'datetime-local',
          label: 'Date of Service Start',
          controlName: 'dosStart',
          required: true
        },

        {
          type: 'datetime-local',
          label: 'Date of Service End',
          controlName: 'dosEnd'
        },

        {
          type: 'select',
          label: 'Facility',
          controlName: 'facility',

          options: [
            '7 Hills Department',
            'BLR ELK GROVE NEW',
            'Metropolitan Health'
          ]
        },

        {
          type: 'text',
          label: 'Facility NPI',
          controlName: 'facilityNpi',
          placeholder: '1234567890'
        },

        {
          type: 'text',
          label: 'Transaction ID',
          controlName: 'transactionId',
          placeholder: 'XXXXXXXXXX',
          required: true
        }

      ]
    },

    /* =========================
        INSURANCE INFORMATION
    ========================== */

    {
      id: 'insuranceInformation',

      title: 'Insurance Information',

      icon: 'shield',

      addButton: true,

      addButtonText: 'Add Another Insurance',

      fields: [

        {
          type: 'select',
          label: 'Insurance Type',
          controlName: 'insuranceType',
          required: true,

          options: [
            'Primary',
            'Secondary'
          ]
        },

        {
          type: 'text',
          label: 'Insurance Name',
          controlName: 'insuranceName',
          placeholder: 'Select a payer',
          required: true
        },

        {
          type: 'text',
          label: 'Member ID',
          controlName: 'memberId',
          placeholder: 'Member ID',
          required: true
        }

      ]
    },

    /* =========================
        PROCEDURE INFORMATION
    ========================== */

    {
      id: 'procedureInformation',

      title: 'Procedure Information',

      icon: 'biotech',

      addButton: true,

      addButtonText: 'Add Another Procedure',

      fields: [

        {
          type: 'text',
          label: 'CPT Code',
          controlName: 'cptCode',
          placeholder: 'Type a CPT/Procedure code',
          required: true
        },

        {
          type: 'text',
          label: 'CPT Description',
          controlName: 'cptDesc',
          placeholder: 'Please enter CPT Description'
        },

        {
          type: 'text',
          label: 'Body Part',
          controlName: 'bodyPart',
          placeholder: 'Body Part'
        }

      ]
    },

    /* =========================
        ICD INFORMATION
    ========================== */

    {
      id: 'icdInformation',

      title: 'ICD Information',

      icon: 'vaccines',

      addButton: true,

      addButtonText: 'Add Another ICD',

      fields: [

        {
          type: 'text',
          label: 'ICD Code',
          controlName: 'icdCode',
          placeholder: 'Type a ICD10 code',
          required: true
        },

        {
          type: 'text',
          label: 'ICD Description',
          controlName: 'icdDesc',
          placeholder: 'Please add ICD description here'
        }

      ]
    },

    /* =========================
        CLINICAL FILE
    ========================== */

    {
      id: 'clinicals',

      title: 'Clinicals',

      icon: 'attach_file',

      fields: [

        {
          type: 'file',

          label: 'Clinical File Upload',

          controlName: 'clinicalFile',

          accept:
            '.pdf,.doc,.docx,.csv,.html,.htm,.bmp,.tiff,.tif,.jpg,.jpeg,.png',

          hint:
            'Allowed: pdf, doc, docx, csv, html, images. Max size 25MB.'
        }

      ]
    }

  ];

  dynamicForms: any = {};

  constructor(
    private fb: FormBuilder
  ) { }

  ngOnInit(): void {

    this.formSections =
      structuredClone(this.formSections);

    this.createForms();

  }

  /* =========================
      CREATE FORMS
  ========================== */

  createForms(): void {

    this.formSections.forEach((section: any) => {

      const group: any = {};

      section.fields.forEach((field: any) => {

        group[field.controlName] =
          new FormControl('');

      });

      this.dynamicForms[section.id] =
        this.fb.group(group);

    });

  }

  /* =========================
      GET CONTROL
  ========================== */

  getControl(
    sectionId: string,
    controlName: string
  ): FormControl {

    return this.dynamicForms[sectionId]
      ?.get(controlName) as FormControl;

  }

  /* =========================
      ADD NEW SECTION
  ========================== */

  addSection(section: any): void {

    const newSection = {

      ...structuredClone(section),

      id:
        section.id +
        '_' +
        Date.now(),

      title:
        section.title +
        ' ' +
        (
          this.formSections.filter(
            x =>
              x.title === section.title
          ).length + 1
        )

    };

    this.formSections.push(newSection);

    const group: any = {};

    newSection.fields.forEach((field: any) => {

      group[field.controlName] =
        new FormControl('');

    });

    this.dynamicForms[newSection.id] =
      this.fb.group(group);

  }
}
