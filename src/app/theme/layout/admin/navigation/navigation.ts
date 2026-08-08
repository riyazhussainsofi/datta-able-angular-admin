export interface NavigationItem {
  id: string;
  title: string;
  type: 'item' | 'collapse' | 'group';
  translate?: string;
  icon?: string;
  hidden?: boolean;
  url?: string;
  classes?: string;
  exactMatch?: boolean;
  external?: boolean;
  target?: boolean;
  breadcrumbs?: boolean;
  children?: NavigationItem[];
}
export const NavigationItems: NavigationItem[] = [
  {
    id: 'navigation',
    title: 'Navigation',
    type: 'group',
    icon: 'icon-navigation',
    children: [

      {
        id: 'dashboard',
        title: 'Dashboard',
        type: 'item',
        classes: 'nav-item',
        icon: 'feather icon-home',
        url: '/dashboard'
      },

      {
        id: 'products',
        title: 'Products',
        type: 'item',
        classes: 'nav-item',
        icon: 'feather icon-shopping-bag',
        url: '/products'
      },

      {
        id: 'categories',
        title: 'Categories',
        type: 'item',
        classes: 'nav-item',
        icon: 'feather icon-grid',
        url: '/categories'
      },

      {
        id: 'orders',
        title: 'Orders',
        type: 'item',
        classes: 'nav-item',
        icon: 'feather icon-shopping-cart',
        url: '/orders'
      },
      {
        id: 'inventory',
        title: 'Inventory',
        type: 'item',
        url: '/inventory',
        icon: 'feather icon-package'
      },
      {
        id: 'suppliers',
        title: 'Suppliers',
        type: 'item',
        url: '/suppliers',
        icon: 'feather icon-truck'
      },

     {
  id: 'payments',
  title: 'Payments',
  type: 'item',
  url: '/payments',
  icon: 'feather icon-credit-card'
},

      {
        id: 'reviews',
        title: 'Reviews',
        type: 'item',
        classes: 'nav-item',
        icon: 'feather icon-message-square',
        url: '/reviews'
      },

      {
        id: 'coupons',
        title: 'Coupons',
        type: 'item',
        classes: 'nav-item',
        icon: 'feather icon-percent',
        url: '/coupons'
      }

    ]
  },

  {
    id: 'printing',
    title: 'Printing Services',
    type: 'group',
    icon: 'icon-navigation',
    children: [

      {
        id: 'custom-orders',
        title: 'Custom Orders',
        type: 'item',
        classes: 'nav-item',
        icon: 'feather icon-printer',
        url: '/custom-orders'
      },

      {
        id: 'banners',
        title: 'Banners',
        type: 'item',
        classes: 'nav-item',
        icon: 'feather icon-image',
        url: '/banners'
      },

      {
        id: 'frames',
        title: 'Frames',
        type: 'item',
        classes: 'nav-item',
        icon: 'feather icon-camera',
        url: '/frames'
      },

      {
        id: 'tshirts',
        title: 'T-Shirts',
        type: 'item',
        classes: 'nav-item',
        icon: 'feather icon-package',
        url: '/tshirts'
      }

    ]
  },
  {
    id: 'settings',
    title: 'Administration',
    type: 'group',
    icon: 'icon-navigation',
    children: [

      {
        id: 'users',
        title: 'Users',
        type: 'item',
        classes: 'nav-item',
        icon: 'feather icon-user',
        url: '/users'
      },

      {
        id: 'roles',
        title: 'Roles',
        type: 'item',
        classes: 'nav-item',
        icon: 'feather icon-shield',
        url: '/roles'
      },

      {
        id: 'settings',
        title: 'Settings',
        type: 'item',
        classes: 'nav-item',
        icon: 'feather icon-settings',
        url: '/settings'
      }

    ]
  },
  {
    id: 'ui-element',
    title: 'UI ELEMENT',
    type: 'group',
    icon: 'icon-ui',
    children: [
      {
        id: 'basic',
        title: 'Component',
        type: 'collapse',
        icon: 'feather icon-box',
        children: [
          {
            id: 'button',
            title: 'Button',
            type: 'item',
            url: '/basic/button'
          },
          {
            id: 'badges',
            title: 'Badges',
            type: 'item',
            url: '/basic/badges'
          },
          {
            id: 'breadcrumb-pagination',
            title: 'Breadcrumb & Pagination',
            type: 'item',
            url: '/basic/breadcrumb-paging'
          },
          {
            id: 'collapse',
            title: 'Collapse',
            type: 'item',
            url: '/basic/collapse'
          },
          {
            id: 'tabs-pills',
            title: 'Tabs & Pills',
            type: 'item',
            url: '/basic/tabs-pills'
          },
          {
            id: 'typography',
            title: 'Typography',
            type: 'item',
            url: '/basic/typography'
          }
        ]
      }
    ]
  },
  {
    id: 'forms',
    title: 'Forms & Tables',
    type: 'group',
    icon: 'icon-group',
    children: [
      {
        id: 'forms-element',
        title: 'Form Elements',
        type: 'item',
        url: '/forms',
        classes: 'nav-item',
        icon: 'feather icon-file-text'
      },
      {
        id: 'tables',
        title: 'Tables',
        type: 'item',
        url: '/tables',
        classes: 'nav-item',
        icon: 'feather icon-server'
      }
    ]
  },
  {
    id: 'chart-maps',
    title: 'Chart',
    type: 'group',
    icon: 'icon-charts',
    children: [
      {
        id: 'apexChart',
        title: 'ApexChart',
        type: 'item',
        url: 'apexchart',
        classes: 'nav-item',
        icon: 'feather icon-pie-chart'
      }
    ]
  },
  {
    id: 'pages',
    title: 'Pages',
    type: 'group',
    icon: 'icon-pages',
    children: [
      {
        id: 'auth',
        title: 'Authentication',
        type: 'collapse',
        icon: 'feather icon-lock',
        children: [
          {
            id: 'signup',
            title: 'Sign up',
            type: 'item',
            url: '/register',
            target: true,
            breadcrumbs: false
          },
          {
            id: 'signin',
            title: 'Sign in',
            type: 'item',
            url: '/login',
            target: true,
            breadcrumbs: false
          }
        ]
      },
      {
        id: 'sample-page',
        title: 'Sample Page',
        type: 'item',
        url: '/sample-page',
        classes: 'nav-item',
        icon: 'feather icon-sidebar'
      },
      {
        id: 'disabled-menu',
        title: 'Disabled Menu',
        type: 'item',
        url: 'javascript:void(0)',
        classes: 'nav-item disabled',
        icon: 'feather icon-power',
        external: true
      },
      {
        id: 'buy_now',
        title: 'Buy Now',
        type: 'item',
        icon: 'feather icon-book',
        classes: 'nav-item',
        url: 'https://codedthemes.com/item/datta-able-angular/',
        target: true,
        external: true
      }
    ]
  }
];
