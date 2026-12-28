program a7q1
    implicit none
    integer :: t, i, j, p, r, piv(3)
    real(8) :: a(3,4), row(4), x(3)
    character(2) :: nm(3,3) = reshape((/'A ','B ','C ','R1','R2','R3','x1','x2','x3'/), (/3,3/))
    open(10, file='in7q1.txt')
    open(20, file='out7q1.txt')
    do t = 1, 3
        do i = 1, 3
            read(10,*) a(i,:)
        end do
        r = 0
        do j = 1, 3
            p = r + maxloc(abs(a(r+1:3,j)), 1)
            if (abs(a(p,j)) < 1d-9) cycle
            r = r + 1
            piv(r) = j
            row = a(r,:)
            a(r,:) = a(p,:)
            a(p,:) = row
            do i = r + 1, 3
                a(i,:) = a(i,:) - a(i,j)/a(r,j)*a(r,:)
            end do
        end do
        write(20,'(/,2a)') ' Case ', achar(96 + t)
        write(20,*) 'Matrix after elimination:'
        do i = 1, 3
            write(20,'(4f10.4)') a(i,:)
        end do
        if (any(abs(a(r+1:3,4)) > 1d-9)) then
            write(20,*) 'A row reads 0 = nonzero, so NO SOLUTION (data inconsistent).'
        else if (r < 3) then
            write(20,*) 'A row reads 0 = 0, so INFINITELY MANY solutions:'
            do i = 1, r
                a(i,:) = a(i,:)/a(i,piv(i))
                write(20,'(3(sp,f9.4,1x,a2),ss,a,f9.4)') (a(i,j), nm(j,t), j = 1, 3), ' =', a(i,4)
            end do
            write(20,*) 'The unknowns that do not lead an equation are free (any value).'
        else
            do i = 3, 1, -1
                x(i) = (a(i,4) - sum(a(i,i+1:3)*x(i+1:3)))/a(i,i)
            end do
            write(20,*) 'UNIQUE solution:'
            write(20,'(3(3x,2a,f9.4))') (nm(j,t), ' =', x(j), j = 1, 3)
        end if
    end do
end program a7q1
