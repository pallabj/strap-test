import type { Schema, Struct } from '@strapi/strapi';

export interface DataAppData extends Struct.ComponentSchema {
  collectionName: 'components_data_app_data';
  info: {
    displayName: 'appData';
  };
  attributes: {
    instagramShareLink: Schema.Attribute.Text;
    metaShareLink: Schema.Attribute.Text;
    referralLink: Schema.Attribute.String;
    supportEmail: Schema.Attribute.String;
    whatsappShareLink: Schema.Attribute.Text;
  };
}

export interface UiAccordion extends Struct.ComponentSchema {
  collectionName: 'components_ui_accordions';
  info: {
    displayName: 'accordion';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface UiList extends Struct.ComponentSchema {
  collectionName: 'components_ui_lists';
  info: {
    displayName: 'list';
  };
  attributes: {
    items: Schema.Attribute.Component<'ui.text', true>;
  };
}

export interface UiText extends Struct.ComponentSchema {
  collectionName: 'components_ui_texts';
  info: {
    displayName: 'text';
  };
  attributes: {
    text: Schema.Attribute.Text;
  };
}

export interface UiTitleDescription extends Struct.ComponentSchema {
  collectionName: 'components_ui_title_descriptions';
  info: {
    displayName: 'titleDescription';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'data.app-data': DataAppData;
      'ui.accordion': UiAccordion;
      'ui.list': UiList;
      'ui.text': UiText;
      'ui.title-description': UiTitleDescription;
    }
  }
}
