export const ClustererIcon = `<svg width="88" height="54" viewBox="6 -9 88 54" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_1727_25301)">
<rect x="4" width="76" height="28" rx="14" fill="white" fill-opacity="0.8" shape-rendering="crispEdges"/>
<rect x="4.25" y="0.25" width="75.5" height="27.5" rx="13.75" stroke="#002C58" stroke-width="0.5" shape-rendering="crispEdges"/>
<rect x="10" y="4" width="20" height="20" rx="10" fill="#002C58"/>
<g clip-path="url(#clip0_1727_25301)">
<path d="M26.6526 9.24609H18.8658C18.6738 9.24609 18.5183 9.41081 18.5183 9.61392V15.1012C18.5183 15.3043 18.6738 15.4686 18.8658 15.4686H26.6526C26.8446 15.4686 27.0001 15.3044 27.0001 15.1012V9.61392C27.0001 9.41081 26.8446 9.24609 26.6526 9.24609Z" fill="white"/>
<path d="M15.8104 16.6875C15.2716 16.6875 14.8345 17.149 14.8345 17.719C14.8345 18.2887 15.2716 18.7507 15.8104 18.7507C16.349 18.7507 16.7856 18.2887 16.7856 17.719C16.7856 17.149 16.349 16.6875 15.8104 16.6875Z" fill="white"/>
<path d="M26.7104 15.899H18.3992C18.2393 15.899 18.1093 15.7616 18.1093 15.5926V11.0174C18.1093 10.8481 17.9799 10.7109 17.8195 10.7109H15.1796C15.0936 10.7109 15.0123 10.7515 14.9574 10.8211L13.0671 13.22C13.0237 13.2748 13 13.3444 13 13.4159V15.5201V16.6204C13 16.7895 13.1297 16.9266 13.2896 16.9266H14.7461C14.982 16.5731 15.3709 16.341 15.8104 16.341C16.2497 16.341 16.6383 16.5731 16.8745 16.9266H22.8193C23.0552 16.5731 23.4438 16.341 23.8834 16.341C24.3229 16.341 24.7112 16.5731 24.9474 16.9266H26.7105C26.8703 16.9266 27 16.7895 27 16.6204V16.2055C27 16.0362 26.8703 15.899 26.7104 15.899ZM14.0583 13.6595V13.4475C14.0583 13.375 14.0817 13.3048 14.1249 13.248L15.3315 11.6767C15.3885 11.6029 15.4735 11.5601 15.5634 11.5601H16.7455C16.9107 11.5601 17.0445 11.7014 17.0445 11.8758V13.6596C17.0445 13.8339 16.9107 13.9752 16.7455 13.9752H14.3568C14.1921 13.9752 14.0583 13.8339 14.0583 13.6595Z" fill="white"/>
<path d="M23.8834 16.6875C23.3446 16.6875 22.908 17.149 22.908 17.719C22.908 18.2887 23.3446 18.7507 23.8834 18.7507C24.422 18.7507 24.8589 18.2887 24.8589 17.719C24.8589 17.149 24.422 16.6875 23.8834 16.6875Z" fill="white"/>
</g>
</g>
<defs>
<filter id="filter0_d_1727_25301" x="0" y="0" width="84" height="36" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1727_25301"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1727_25301" result="shape"/>
</filter>
<clipPath id="clip0_1727_25301">
<rect width="14" height="14" fill="white" transform="translate(13 7)"/>
</clipPath>
</defs>
</svg>

`;
export const getClustererIcon = (count: number): google.maps.Icon => {
  const svg = `
 <svg width="76" height="28" viewBox="0 0 84 36" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_1727_25301)">
<rect x="4" width="76" height="28" rx="14" fill="white" fill-opacity="0.8" shape-rendering="crispEdges"/>
<rect x="4.25" y="0.25" width="75.5" height="27.5" rx="13.75" stroke="#002C58" stroke-width="0.5" shape-rendering="crispEdges"/>
<rect x="10" y="4" width="20" height="20" rx="10" fill="#002C58"/>
<g clip-path="url(#clip0_1727_25301)">
<path d="M26.6526 9.24609H18.8658C18.6738 9.24609 18.5183 9.41081 18.5183 9.61392V15.1012C18.5183 15.3043 18.6738 15.4686 18.8658 15.4686H26.6526C26.8446 15.4686 27.0001 15.3044 27.0001 15.1012V9.61392C27.0001 9.41081 26.8446 9.24609 26.6526 9.24609Z" fill="white"/>
<path d="M15.8104 16.6875C15.2716 16.6875 14.8345 17.149 14.8345 17.719C14.8345 18.2887 15.2716 18.7507 15.8104 18.7507C16.349 18.7507 16.7856 18.2887 16.7856 17.719C16.7856 17.149 16.349 16.6875 15.8104 16.6875Z" fill="white"/>
<path d="M26.7104 15.899H18.3992C18.2393 15.899 18.1093 15.7616 18.1093 15.5926V11.0174C18.1093 10.8481 17.9799 10.7109 17.8195 10.7109H15.1796C15.0936 10.7109 15.0123 10.7515 14.9574 10.8211L13.0671 13.22C13.0237 13.2748 13 13.3444 13 13.4159V15.5201V16.6204C13 16.7895 13.1297 16.9266 13.2896 16.9266H14.7461C14.982 16.5731 15.3709 16.341 15.8104 16.341C16.2497 16.341 16.6383 16.5731 16.8745 16.9266H22.8193C23.0552 16.5731 23.4438 16.341 23.8834 16.341C24.3229 16.341 24.7112 16.5731 24.9474 16.9266H26.7105C26.8703 16.9266 27 16.7895 27 16.6204V16.2055C27 16.0362 26.8703 15.899 26.7104 15.899ZM14.0583 13.6595V13.4475C14.0583 13.375 14.0817 13.3048 14.1249 13.248L15.3315 11.6767C15.3885 11.6029 15.4735 11.5601 15.5634 11.5601H16.7455C16.9107 11.5601 17.0445 11.7014 17.0445 11.8758V13.6596C17.0445 13.8339 16.9107 13.9752 16.7455 13.9752H14.3568C14.1921 13.9752 14.0583 13.8339 14.0583 13.6595Z" fill="white"/>
<path d="M23.8834 16.6875C23.3446 16.6875 22.908 17.149 22.908 17.719C22.908 18.2887 23.3446 18.7507 23.8834 18.7507C24.422 18.7507 24.8589 18.2887 24.8589 17.719C24.8589 17.149 24.422 16.6875 23.8834 16.6875Z" fill="white"/>
</g>
<text x="36" y="20" fill="#000" font-size="16" font-weight="bold" font-family="Arial">${count}</text>    
</g>
<defs>
<filter id="filter0_d_1727_25301" x="0" y="0" width="84" height="36" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1727_25301"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1727_25301" result="shape"/>
</filter>
<clipPath id="clip0_1727_25301">
<rect width="14" height="14" fill="white" transform="translate(13 7)"/>
</clipPath>
</defs>
</svg>

  `;

  const encoded = encodeURIComponent(svg);
  const url = `data:image/svg+xml;charset=UTF-8,${encoded}`;

  return {
    url,
    scaledSize: new google.maps.Size(88, 54),
    anchor: new google.maps.Point(44, 27), // Adjust to center bottom if needed
  };
};
export const getVehicleIconData = (
  rc_number: string,
  chassisNumber: string,
  vehicleType: string,
): google.maps.Icon => {
  const svg = `
<svg width="76" height="28" viewBox="0 0 76 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<foreignObject x="-4" y="-4" width="84" height="36"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(2px);clip-path:url(#bgblur_1_1727_25310_clip_path);height:100%;width:100%"></div></foreignObject><g data-figma-bg-blur-radius="4">
<g clip-path="url(#clip0_1727_25310)">
<rect width="76" height="28" rx="8" fill="white" fill-opacity="0.8"/>
<text x="4" y="8" fill="#002C58" font-size="8" font-weight="bold" font-family="Arial">${rc_number}</text>    
<text x="4" y="17" fill="#002C58" font-size="6" font-family="Arial">${chassisNumber}</text>
<text x="4" y="26" fill="#002C58" font-size="6" font-weight="500" font-family="Arial">${vehicleType}</text>
</g>
</g>
<defs>
<clipPath id="bgblur_1_1727_25310_clip_path" transform="translate(4 4)"><rect width="76" height="28" rx="8"/>
</clipPath><clipPath id="clip0_1727_25310">
<rect width="76" height="28" rx="8" fill="white"/>
</clipPath>
</defs>
</svg>

  `;

  const encoded = encodeURIComponent(svg);
  const url = `data:image/svg+xml;charset=UTF-8,${encoded}`;

  return {
    url,
    scaledSize: new google.maps.Size(88, 54),
    anchor: new google.maps.Point(44, 27), // Adjust to center bottom if needed
  };
};
export const ClustererIconDark = `<svg width="88" height="54" viewBox="0 0 88 54" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_201_3067)">
<mask id="path-1-inside-1_201_3067" fill="white">
<path fill-rule="evenodd" clip-rule="evenodd" d="M20 4C13.3726 4 8 9.37258 8 16V23C8 29.6274 13.3726 35 20 35H37.8416L42.4152 40.9413C43.2158 41.9813 44.7842 41.9813 45.5848 40.9413L50.1584 35H68C74.6274 35 80 29.6274 80 23V16C80 9.37258 74.6274 4 68 4H20Z"/>
</mask>
<path fill-rule="evenodd" clip-rule="evenodd" d="M20 4C13.3726 4 8 9.37258 8 16V23C8 29.6274 13.3726 35 20 35H37.8416L42.4152 40.9413C43.2158 41.9813 44.7842 41.9813 45.5848 40.9413L50.1584 35H68C74.6274 35 80 29.6274 80 23V16C80 9.37258 74.6274 4 68 4H20Z" fill="#212121"/>
<path d="M37.8416 35L38.634 34.39L38.3338 34H37.8416V35ZM42.4152 40.9413L43.2076 40.3313H43.2076L42.4152 40.9413ZM45.5848 40.9413L44.7924 40.3313H44.7924L45.5848 40.9413ZM50.1584 35V34H49.6662L49.366 34.39L50.1584 35ZM9 16C9 9.92487 13.9249 5 20 5V3C12.8203 3 7 8.8203 7 16H9ZM9 23V16H7V23H9ZM20 34C13.9249 34 9 29.0751 9 23H7C7 30.1797 12.8203 36 20 36V34ZM37.8416 34H20V36H37.8416V34ZM43.2076 40.3313L38.634 34.39L37.0492 35.61L41.6228 41.5513L43.2076 40.3313ZM44.7924 40.3313C44.3921 40.8513 43.6079 40.8513 43.2076 40.3313L41.6228 41.5513C42.8237 43.1113 45.1763 43.1113 46.3772 41.5513L44.7924 40.3313ZM49.366 34.39L44.7924 40.3313L46.3772 41.5513L50.9508 35.61L49.366 34.39ZM68 34H50.1584V36H68V34ZM79 23C79 29.0751 74.0751 34 68 34V36C75.1797 36 81 30.1797 81 23H79ZM79 16V23H81V16H79ZM68 5C74.0751 5 79 9.92487 79 16H81C81 8.8203 75.1797 3 68 3V5ZM20 5H68V3H20V5Z" fill="#D6E1E6" mask="url(#path-1-inside-1_201_3067)"/>
</g>
<circle cx="24" cy="20" r="10" fill="#1C85E8"/>
<g clip-path="url(#clip0_201_3067)">
<path d="M20.25 18H21.5V17C21.5 16.45 21.95 16 22.5 16H28.5C29.05 16 29.5 16.45 29.5 17V21.5C29.5 22.05 29.05 22.5 28.5 22.5C28.5 23.33 27.83 24 27 24C26.17 24 25.5 23.33 25.5 22.5H22.5C22.5 23.33 21.83 24 21 24C20.17 24 19.5 23.33 19.5 22.5H19C18.725 22.5 18.5 22.275 18.5 22V20.335C18.5 20.12 18.57 19.91 18.7 19.735L19.85 18.2C19.945 18.075 20.095 18 20.25 18ZM27 23C27.275 23 27.5 22.775 27.5 22.5C27.5 22.225 27.275 22 27 22C26.725 22 26.5 22.225 26.5 22.5C26.5 22.775 26.725 23 27 23ZM20.25 18.75L19.27 20H21.5V18.75H20.25ZM21 23C21.275 23 21.5 22.775 21.5 22.5C21.5 22.225 21.275 22 21 22C20.725 22 20.5 22.225 20.5 22.5C20.5 22.775 20.725 23 21 23Z" fill="#F6F9FC"/>
</g>
<defs>
<filter id="filter0_d_201_3067" x="0" y="0" width="88" height="53.7212" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="4"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.329653 0 0 0 0 0.377523 0 0 0 0 0.420833 0 0 0 0.24 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_201_3067"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_201_3067" result="shape"/>
</filter>
<clipPath id="clip0_201_3067">
<rect width="12" height="12" fill="white" transform="matrix(-1 0 0 1 30 14)"/>
</clipPath>
</defs>
</svg>
`;
