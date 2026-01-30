import React, { ReactNode } from 'react';

export interface LayoutProps {
  children: ReactNode;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: React.ComponentType<any>;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

export interface NavItem {
  label: string;
  path: string;
}