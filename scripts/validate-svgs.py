#!/usr/bin/env python3
"""
SVG Validation Script
Validates SVG files for XML well-formedness, GitHub compatibility, and accessibility.
"""
import xml.etree.ElementTree as ET
import sys
from pathlib import Path

ASSETS_DIR = Path(__file__).parent.parent / "assets" / "profile"

REQUIRED_ATTRIBUTES = {
    "svg": ["xmlns", "viewBox", "width", "height", "role"],
}

RECOMMENDED_ATTRIBUTES = {
    "svg": ["aria-labelledby"],
}

FORBIDDEN_ELEMENTS = ["script", "iframe", "foreignObject"]
FORBIDDEN_ATTRIBUTES = ["onload", "onclick", "onmouseover", "onerror", "javascript:"]

def validate_svg(filepath):
    """Validate a single SVG file."""
    errors = []
    warnings = []
    
    try:
        tree = ET.parse(filepath)
        root = tree.getroot()
    except ET.ParseError as e:
        errors.append(f"XML Parse Error: {e}")
        return errors, warnings
    
    # Check root element
    svg_ns = "http://www.w3.org/2000/svg"
    if root.tag != f"{{{svg_ns}}}svg":
        errors.append("Root element must be <svg> in SVG namespace")
    
    # Check required attributes (xmlns is implicit in namespace)
    for attr in REQUIRED_ATTRIBUTES.get("svg", []):
        if attr == "xmlns":
            # xmlns is implicit when root is in SVG namespace - already checked above
            continue
        if attr not in root.attrib:
            errors.append(f"Missing required attribute: {attr}")
    
    # Check recommended attributes
    for attr in RECOMMENDED_ATTRIBUTES.get("svg", []):
        if attr not in root.attrib:
            warnings.append(f"Missing recommended attribute: {attr}")
    
    # Check for forbidden elements
    for elem in root.iter():
        tag = elem.tag.split("}")[-1] if "}" in elem.tag else elem.tag
        if tag in FORBIDDEN_ELEMENTS:
            errors.append(f"Forbidden element found: <{tag}>")
    
    # Check for forbidden attributes (inline event handlers, javascript:)
    for elem in root.iter():
        for attr, value in elem.attrib.items():
            attr_lower = attr.lower()
            value_lower = value.lower()
            for forbidden in FORBIDDEN_ATTRIBUTES:
                if forbidden in attr_lower or forbidden in value_lower:
                    errors.append(f"Forbidden attribute/value: {attr}={value}")
    
    # Check for accessibility: title and desc
    has_title = False
    has_desc = False
    for child in root:
        tag = child.tag.split("}")[-1] if "}" in child.tag else child.tag
        if tag == "title":
            has_title = True
        elif tag == "desc":
            has_desc = True
    
    if not has_title:
        warnings.append("Missing <title> element for accessibility")
    if not has_desc:
        warnings.append("Missing <desc> element for accessibility")
    
    # Check viewBox format
    viewbox = root.attrib.get("viewBox", "")
    if viewbox:
        parts = viewbox.split()
        if len(parts) != 4:
            warnings.append(f"viewBox should have 4 values: {viewbox}")
    
    # Check width/height are present
    if "width" not in root.attrib or "height" not in root.attrib:
        warnings.append("Missing width/height attributes")
    
    # File size check
    size_kb = filepath.stat().st_size / 1024
    if size_kb > 500:
        errors.append(f"SVG exceeds 500 KB limit: {size_kb:.1f} KB")
    
    return errors, warnings

def collect_active_svgs():
    """Collect active SVG files under assets/profile, excluding backup-* folders."""
    svgs = []
    for path in sorted(ASSETS_DIR.rglob("*.svg")):
        rel_parts = path.relative_to(ASSETS_DIR).parts
        if any(part.startswith("backup-") for part in rel_parts):
            continue
        svgs.append(path)
    return svgs

def main():
    print("🔍 Validating SVG assets...")
    
    svg_files = collect_active_svgs()
    if not svg_files:
        print("  ⚠️  No SVG files found in assets/profile/")
        return 0
    
    all_errors = []
    all_warnings = []
    
    for svg_file in svg_files:
        rel_name = str(svg_file.relative_to(ASSETS_DIR))
        print(f"  Checking {rel_name}...")
        errors, warnings = validate_svg(svg_file)
        
        if errors:
            for e in errors:
                print(f"    ❌ {e}")
            all_errors.extend([f"{rel_name}: {e}" for e in errors])
        else:
            print(f"    ✅ Valid XML")
        
        for w in warnings:
            print(f"    ⚠️  {w}")
        all_warnings.extend([f"{rel_name}: {w}" for w in warnings])
    
    print()
    if all_errors:
        print(f"❌ {len(all_errors)} error(s) found")
        return 1
    else:
        print(f"✅ All {len(svg_files)} SVG files valid")
        if all_warnings:
            print(f"   ({len(all_warnings)} warnings)")
        return 0

if __name__ == "__main__":
    sys.exit(main())