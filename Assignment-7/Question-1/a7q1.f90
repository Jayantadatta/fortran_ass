program a7q1
    implicit none
    integer :: t, i, k
    real(8) :: a(3,4), x(3)
    open(10, file='in7q1.txt')
    open(20, file='out7q1.txt')
    do t = 1, 3
        read(10,*) (a(i,:), i = 1, 3)
        do k = 1, 2
            if (abs(a(k,k)) < 1d-9) cycle
            do i = k + 1, 3
                a(i,:) = a(i,:) - a(i,k)/a(k,k)*a(k,:)
            end do
        end do
        write(20,*) 'Problem', t, ' after elimination'
        write(20,'(4f10.4)') (a(i,:), i = 1, 3)
        if (abs(a(3,3)) > 1d-9) then
            x = 0
            do i = 3, 1, -1
                x(i) = (a(i,4) - sum(a(i,1:3)*x))/a(i,i)
            end do
            write(20,*) 'Unique solution'
            write(20,'(3f10.4)') x
        else if (abs(a(3,4)) > 1d-9) then
            write(20,*) 'No solution'
        else
            write(20,*) 'Infinitely many solutions: x1 = p + q*x2 + r*x3'
            write(20,'(a,3f10.4)') ' p, q, r =', a(1,4)/a(1,1), -a(1,2)/a(1,1), -a(1,3)/a(1,1)
        end if
    end do
end program a7q1
