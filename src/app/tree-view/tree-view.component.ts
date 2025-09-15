import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tree-view',
  imports: [],
  templateUrl: './tree-view.component.html',
  styleUrl: './tree-view.component.css'
})
export class TreeViewComponent {
  @Input() root!: string;
  @Input() tree!: Record<string, string[]>;

  getChildNode(node: string): string[] {
    return this.tree[node] || [];
  }
}
