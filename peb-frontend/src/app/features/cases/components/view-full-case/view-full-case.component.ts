import { Component } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup
} from '@angular/forms';
import { Router } from '@angular/router';
import { CaseserviceService } from '../../caseService/caseservice.service';

@Component({
  selector: 'app-view-full-case',
  templateUrl: './view-full-case.component.html',
  styleUrls: ['./view-full-case.component.css']
})
export class ViewFullCaseComponent {

  /* =========================
      CASE SECTIONS
  ========================== */

  caseSections: any[] = [

    {
      id: 'physician',

      title: 'Physician Information',

      icon: 'fas fa-user-md',

      fields: [

        {
          label: 'First Name*',
          value: 'Test First Name'
        },

        {
          label: 'Last Name*',
          value: 'Test Last Name'
        },

        {
          label: 'NPI*',
          value: '1234567890'
        },

        {
          label: 'Phone',
          value: 'Test Phone'
        },

        {
          label: 'Fax*',
          value: 'Test Fax'
        },

        {
          label: 'State',
          value: 'Test State'
        }

      ]
    },

    {
      id: 'patient',

      title: 'Patient Information',

      icon: 'fas fa-user',

      fields: [

        {
          label: 'First Name*',
          value: 'Test Patient First'
        },

        {
          label: 'Middle Name',
          value: 'Test Middle'
        },

        {
          label: 'Last Name*',
          value: 'Test Patient Last'
        },

        {
          label: 'DOB*',
          value: '01/01/1990'
        },

        {
          label: 'Gender*',
          value: 'Male'
        },

        {
          label: 'Patient ID*',
          value: '983000'
        }

      ]
    },

    {
      id: 'service',

      title: 'Service & Facility',

      icon: 'fas fa-hospital',

      fields: [

        {
          label: 'Service Start*',
          value: 'Test Date 12:00 AM'
        },

        {
          label: 'Facility Name*',
          value: 'Test Facility Name'
        },

        {
          label: 'Transaction ID*',
          value: 'TEST_TRANS_123'
        }

      ]
    },

    {
      id: 'insurance',

      title: 'Insurance Information',

      icon: 'fas fa-shield-alt',

      buttonText: '+ Add Another Insurance',

      fields: [

        {
          label: 'Insurance Type*',
          value: 'Primary'
        },

        {
          label: 'Insurance Name*',
          value: 'Test Aetna'
        },

        {
          label: 'Member ID*',
          value: 'RN3781'
        }

      ]
    },

    {
      id: 'procedure',

      title: 'Procedure Information',

      icon: 'fas fa-microscope',

      fields: [

        {
          label: 'CPT Code*',
          value: '74181'
        },

        {
          label: 'Test Name',
          value: 'Test MRI Abdomen'
        },

        {
          label: 'Body Part',
          value: 'Abdomen'
        }

      ]
    },

    {
      id: 'icd',

      title: 'ICD Information',

      icon: 'fas fa-stethoscope',

      buttonText: '+ Add Another ICD',

      gridStyle: '1fr 2fr',

      fields: [

        {
          label: 'ICD Code*',
          value: 'R50'
        },

        {
          label: 'Description',
          value: 'Test Fever of Unknown Origin'
        }

      ]
    },

    {
      id: 'clinicals',

      title: 'Clinicals',

      icon: 'fas fa-paperclip',

      file: {

        controlName: 'clinicalFile',

        fileName: 'test_clinical_report.pdf',

        uploadedTime: 'Uploaded 2 hours ago'

      },

      uploadText:
        'Click to upload clinical files or drag & drop'
    },


  ];

  /* =========================
      FORMS
  ========================== */

  dynamicForms: any = {};

  clinicalForm!: FormGroup;
  caseData:any;

  constructor(
    private fb: FormBuilder, private router:Router, private service:CaseserviceService
  ) {

    this.createForms();

    this.createClinicalForm();

          this.service.viewFullCaseData.subscribe((res):any=>{
        // console.log(res);
        this.caseData = res;
      })

  }

  /* =========================
      CREATE DYNAMIC FORMS
  ========================== */

  createForms(): void {

    this.caseSections.forEach((section: any) => {

      const group: any = {};

      if (section.fields) {

        section.fields.forEach((field: any) => {

          const key =
            this.generateKey(field.label);

          group[key] =
            new FormControl(field.value);

        });

      }

      this.dynamicForms[section.id] =
        this.fb.group(group);

    });

  }

  /* =========================
      FILE FORM
  ========================== */

  createClinicalForm(): void {

    this.clinicalForm =
      this.fb.group({

        clinicalFile: [null]

      });

  }

  /* =========================
      GET INPUT CONTROL
  ========================== */

  getControl(
    sectionId: string,
    label: string
  ): FormControl {

    const key =
      this.generateKey(label);

    return this.dynamicForms[sectionId]
      ?.controls[key] as FormControl;

  }

  /* =========================
      GET FILE CONTROL
  ========================== */

  getFileControl(
    controlName: string
  ): FormControl {

    return this.clinicalForm.get(
      controlName
    ) as FormControl;

  }

  /* =========================
      GENERATE KEY
  ========================== */

  generateKey(label: string): string {

    return label
      .replace('*', '')
      .replace(/\s+/g, '')
      .toLowerCase();

  }

  /* =========================
      ICON MAP
  ========================== */

  getMaterialIcon(id: string): string {

    const icons: any = {

      physician: 'medical_services',

      patient: 'person',

      service: 'business',

      insurance: 'shield',

      procedure: 'biotech',

      icd: 'vaccines',

      clinicals: 'attach_file'

    };

    return icons[id] || 'folder';

  }

  /* =========================
      add card section
  ========================== */

  addNewSection(index: number): void {

    const section =
      this.caseSections[index];

    if (!section) return;

    /* ONLY ALLOW FOR THESE */

    if (
      section.id !== 'insurance' &&
      section.id !== 'icd'
    ) {
      return;
    }

    const count =
      this.caseSections.filter(
        (x: any) =>
          x.id.startsWith(section.id)
      ).length;

    const newSection = {

      ...section,

      id:
        section.id + '_' + count,

      title:
        section.title + ' #' + count,

      fields:
        section.fields
          ? section.fields.map((field: any) => ({
            ...field
          }))
          : []

    };

    /* CREATE FORM */

    const group: any = {};

    if (newSection.fields) {

      newSection.fields.forEach((field: any) => {

        const key =
          this.generateKey(field.label);

        group[key] =
          new FormControl('');

      });

    }

    this.dynamicForms[newSection.id] =
      this.fb.group(group);

    this.caseSections.splice(
      index + 1,
      0,
      newSection
    );

    /* ADD ONLY ONCE */

    // this.caseSections = [
    //   ...this.caseSections,
    //   newSection
    // ];

  }

  trackBySection(
    index: number,
    item: any
  ): string {

    return item.id;

  }

  backToCase(){
    this.router.navigate(['/dashboard/cases/'])
    this.service.viewFullCaseIsActive.next(true)
  }

}